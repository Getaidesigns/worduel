import { useState, useEffect, useCallback } from "react";
import { getDailyWord, evaluateGuess, isValidWord } from "../lib/words";
import { loadPlayerState, savePlayerState, saveToLeaderboard } from "../lib/gameState";

const ROWS = 6;
const COLS = 5;

const KEYBOARD_ROWS = [
  ["Q","W","E","R","T","Y","U","I","O","P"],
  ["A","S","D","F","G","H","J","K","L"],
  ["ENTER","Z","X","C","V","B","N","M","⌫"],
];

export default function GameBoard({ nickname, onFinish, mode = "daily" }) {
  const answer = getDailyWord();
  const [guesses, setGuesses] = useState([]);
  const [current, setCurrent] = useState("");
  const [gameOver, setGameOver] = useState(false);
  const [won, setWon] = useState(false);
  const [toast, setToast] = useState("");
  const [shakeRow, setShakeRow] = useState(-1);
  const [keyStates, setKeyStates] = useState({});

  useEffect(() => {
    const saved = loadPlayerState(nickname);
    if (saved) {
      setGuesses(saved.guesses || []);
      setGameOver(saved.gameOver || false);
      setWon(saved.won || false);
      const ks = {};
      (saved.guesses || []).forEach(g => {
        g.result.forEach((r, i) => {
          const letter = g.guess[i];
          if (r === "correct") ks[letter] = "correct";
          else if (r === "present" && ks[letter] !== "correct") ks[letter] = "present";
          else if (!ks[letter]) ks[letter] = "absent";
        });
      });
      setKeyStates(ks);
      if (saved.gameOver && onFinish) {
        setTimeout(() => onFinish(saved.guesses, saved.won), 300);
      }
    }
  }, [nickname]);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2500);
  };

  const submitGuess = useCallback(() => {
    if (current.length < COLS) { showToast("Not enough letters"); setShakeRow(guesses.length); setTimeout(() => setShakeRow(-1), 600); return; }
    if (!isValidWord(current)) { showToast("Not in word list"); setShakeRow(guesses.length); setTimeout(() => setShakeRow(-1), 600); return; }

    const result = evaluateGuess(current, answer);
    const newGuess = { guess: current, result };
    const newGuesses = [...guesses, newGuess];
    setGuesses(newGuesses);
    setCurrent("");

    // Update key states
    const ks = { ...keyStates };
    result.forEach((r, i) => {
      const letter = current[i];
      if (r === "correct") ks[letter] = "correct";
      else if (r === "present" && ks[letter] !== "correct") ks[letter] = "present";
      else if (!ks[letter]) ks[letter] = "absent";
    });
    setKeyStates(ks);

    const isWon = result.every(r => r === "correct");
    const isLost = newGuesses.length >= ROWS && !isWon;
    const finished = isWon || isLost;

    const state = { guesses: newGuesses, gameOver: finished, won: isWon };
    savePlayerState(nickname, state);

    if (isWon) { showToast(["Genius!", "Magnificent!", "Impressive!", "Splendid!", "Great!", "Phew!"][newGuesses.length - 1] || "Yay!"); }
    if (isLost) { showToast(answer); }

    if (finished) {
      setGameOver(true);
      setWon(isWon);
      saveToLeaderboard(nickname, newGuesses, isWon);
      if (onFinish) setTimeout(() => onFinish(newGuesses, isWon), 1600);
    }
  }, [current, guesses, answer, nickname, keyStates, onFinish]);

  const handleKey = useCallback((key) => {
    if (gameOver) return;
    if (key === "ENTER") { submitGuess(); return; }
    if (key === "⌫" || key === "BACKSPACE") { setCurrent(c => c.slice(0, -1)); return; }
    if (/^[A-Z]$/.test(key) && current.length < COLS) setCurrent(c => c + key);
  }, [gameOver, current, submitGuess]);

  useEffect(() => {
    const handler = (e) => handleKey(e.key.toUpperCase());
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [handleKey]);

  return (
    <div className="game-layout">
      {toast && <div className="toast">{toast}</div>}

      <div className="board">
        {Array(ROWS).fill(null).map((_, r) => {
          const guess = guesses[r];
          const isActive = r === guesses.length;
          const rowLetters = guess ? guess.guess : (isActive ? current : "");
          return (
            <div key={r} className="board-row">
              {Array(COLS).fill(null).map((_, c) => {
                const letter = rowLetters[c] || "";
                const state = guess ? guess.result[c] : (letter ? "filled" : "");
                return (
                  <div
                    key={c}
                    className={`tile ${state} ${shakeRow === r ? "shake" : ""}`}
                    style={guess ? { animationDelay: `${c * 0.1}s` } : {}}
                  >
                    {letter}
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
              <button
                key={k}
                className={`key ${k.length > 1 ? "wide" : ""} ${keyStates[k] || ""}`}
                onClick={() => handleKey(k)}
              >
                {k}
              </button>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
