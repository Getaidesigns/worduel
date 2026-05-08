import { useState, useEffect, useCallback } from "react";
import { getDailyWord, evaluateGuess, isValidWord } from "../lib/words";
import { loadCoopState, saveCoopGuess } from "../lib/gameState";

const ROWS = 6;
const COLS = 5;

const KEYBOARD_ROWS = [
  ["Q","W","E","R","T","Y","U","I","O","P"],
  ["A","S","D","F","G","H","J","K","L"],
  ["ENTER","Z","X","C","V","B","N","M","⌫"],
];

const EMOJI = { correct: "🟩", present: "🟨", absent: "⬛" };

export default function CoopBoard({ nickname, onFinish }) {
  const [state, setState] = useState({ guesses: [], contributors: [], finished: false, won: false });
  const [current, setCurrent] = useState("");
  const [toast, setToast] = useState("");
  const [shakeRow, setShakeRow] = useState(-1);
  const [keyStates, setKeyStates] = useState({});

  const refresh = () => {
    const s = loadCoopState();
    setState(s);
    const ks = {};
    (s.guesses || []).forEach(g => {
      g.result.forEach((r, i) => {
        const letter = g.guess[i];
        if (r === "correct") ks[letter] = "correct";
        else if (r === "present" && ks[letter] !== "correct") ks[letter] = "present";
        else if (!ks[letter]) ks[letter] = "absent";
      });
    });
    setKeyStates(ks);
    return s;
  };

  useEffect(() => {
    const s = refresh();
    if (s.finished && onFinish) setTimeout(() => onFinish(s.guesses, s.won), 300);
    const interval = setInterval(() => {
      const updated = refresh();
      if (updated.finished && onFinish) {
        clearInterval(interval);
        setTimeout(() => onFinish(updated.guesses, updated.won), 300);
      }
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(""), 2500); };

  const submitGuess = useCallback(() => {
    if (state.finished) return;
    if (current.length < COLS) { showToast("Not enough letters"); setShakeRow(state.guesses.length); setTimeout(() => setShakeRow(-1), 600); return; }
    if (!isValidWord(current)) { showToast("Not in word list"); setShakeRow(state.guesses.length); setTimeout(() => setShakeRow(-1), 600); return; }

    const newState = saveCoopGuess(nickname, current);
    setState(newState);
    setCurrent("");

    const ks = { ...keyStates };
    const lastGuess = newState.guesses[newState.guesses.length - 1];
    lastGuess.result.forEach((r, i) => {
      const letter = lastGuess.guess[i];
      if (r === "correct") ks[letter] = "correct";
      else if (r === "present" && ks[letter] !== "correct") ks[letter] = "present";
      else if (!ks[letter]) ks[letter] = "absent";
    });
    setKeyStates(ks);

    if (newState.won) showToast("Team wins! 🎉");
    if (newState.finished && !newState.won) showToast(getDailyWord());
    if (newState.finished && onFinish) setTimeout(() => onFinish(newState.guesses, newState.won), 1600);
  }, [current, state, nickname, keyStates, onFinish]);

  const handleKey = useCallback((key) => {
    if (state.finished) return;
    if (key === "ENTER") { submitGuess(); return; }
    if (key === "⌫" || key === "BACKSPACE") { setCurrent(c => c.slice(0, -1)); return; }
    if (/^[A-Z]$/.test(key) && current.length < COLS) setCurrent(c => c + key);
  }, [state.finished, current, submitGuess]);

  useEffect(() => {
    const handler = (e) => handleKey(e.key.toUpperCase());
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [handleKey]);

  const uniquePlayers = [...new Set(state.contributors || [])];

  return (
    <div className="game-layout">
      {toast && <div className="toast">{toast}</div>}

      <div className="coop-info">
        <strong style={{ color: "var(--accent3)" }}>Co-op Mode</strong> — Everyone shares the same board.
        Take turns guessing with your group!
        {uniquePlayers.length > 0 && (
          <div className="coop-contributor">Players: {uniquePlayers.join(", ")}</div>
        )}
      </div>

      <div className="board">
        {Array(ROWS).fill(null).map((_, r) => {
          const guess = state.guesses[r];
          const isActive = r === state.guesses.length;
          const rowLetters = guess ? guess.guess : (isActive ? current : "");
          return (
            <div key={r} className="board-row">
              {Array(COLS).fill(null).map((_, c) => {
                const letter = rowLetters[c] || "";
                const tileState = guess ? guess.result[c] : (letter ? "filled" : "");
                return (
                  <div key={c} className={`tile ${tileState} ${shakeRow === r ? "shake" : ""}`} style={guess ? { animationDelay: `${c * 0.1}s` } : {}}>
                    {letter}
                    {guess && c === 4 && <span className="tile-contributor">{guess.nickname?.slice(0,3)}</span>}
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>

      <div className="keyboard">
        {KEYBOARD_ROWS.map((row, r) => (
          <div key={r} className="keyboard-row">
            {row.map(k => (
              <button key={k} className={`key ${k.length > 1 ? "wide" : ""} ${keyStates[k] || ""}`} onClick={() => handleKey(k)}>
                {k}
              </button>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
