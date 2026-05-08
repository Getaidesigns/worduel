import { useState, useEffect } from "react";
import GameBoard from "../components/GameBoard";
import CoopBoard from "../components/CoopBoard";
import ResultScreen from "../components/ResultScreen";
import Leaderboard from "../components/Leaderboard";
import { getNickname, setNickname as saveNickname } from "../lib/gameState";

export default function Home() {
  const [nickname, setNickname] = useState("");
  const [inputName, setInputName] = useState("");
  const [tab, setTab] = useState("daily"); // daily | coop | leaderboard
  const [result, setResult] = useState(null); // { guesses, won }
  const [showResult, setShowResult] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const saved = getNickname();
    if (saved) { setNickname(saved); }
    setReady(true);
  }, []);

  const handleSetNickname = (e) => {
    e.preventDefault();
    const name = inputName.trim().slice(0, 12);
    if (!name) return;
    saveNickname(name);
    setNickname(name);
  };

  const handleFinish = (guesses, won) => {
    setResult({ guesses, won });
    setShowResult(true);
  };

  const handleResultClose = () => {
    setShowResult(false);
    setTab("leaderboard");
  };

  const handleChangeName = () => {
    setNickname("");
    saveNickname("");
    setInputName("");
    setResult(null);
    setShowResult(false);
  };

  if (!ready) return null;

  // Landing / nickname screen
  if (!nickname) {
    return (
      <div className="page">
        <header className="header">
          <span className="logo">WORD<span>UEL</span></span>
        </header>
        <div className="hero">
          <div className="hero-title">
            <div className="highlight">WORD</div>
            <div className="highlight2">UEL</div>
          </div>
          <p className="hero-subtitle">
            The daily word duel. Compete against friends, team up, and share your score — all in one place.
          </p>
          <form className="nickname-form" onSubmit={handleSetNickname}>
            <input
              className="input-field"
              type="text"
              placeholder="Enter nickname"
              value={inputName}
              onChange={e => setInputName(e.target.value)}
              maxLength={12}
              autoFocus
            />
            <button className="btn btn-primary" type="submit">
              Start Playing →
            </button>
          </form>
          <div className="mode-grid">
            <div className="mode-card">
              <div className="mode-icon">📅</div>
              <div className="mode-title">Daily</div>
              <div className="mode-desc">One new word every day. Same word for your whole group — see who solves it first.</div>
            </div>
            <div className="mode-card">
              <div className="mode-icon">🤝</div>
              <div className="mode-title">Co-op</div>
              <div className="mode-desc">Share the board with friends. Take turns guessing together to beat the word.</div>
            </div>
            <div className="mode-card">
              <div className="mode-icon">🏆</div>
              <div className="mode-title">Leaderboard</div>
              <div className="mode-desc">See how you rank against everyone who played today's word.</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <header className="header">
        <a href="#" className="logo" onClick={e => { e.preventDefault(); setTab("daily"); }}>WORD<span>UEL</span></a>
        <nav className="nav-tabs">
          <button className={`nav-tab ${tab === "daily" ? "active" : ""}`} onClick={() => setTab("daily")}>Daily</button>
          <button className={`nav-tab ${tab === "coop" ? "active" : ""}`} onClick={() => setTab("coop")}>Co-op</button>
          <button className={`nav-tab ${tab === "leaderboard" ? "active" : ""}`} onClick={() => setTab("leaderboard")}>Board</button>
        </nav>
        <button className="nickname-badge" onClick={handleChangeName}>
          👤 <span>{nickname}</span>
        </button>
      </header>

      {showResult && result && (
        <ResultScreen
          guesses={result.guesses}
          won={result.won}
          nickname={nickname}
          onClose={handleResultClose}
          mode={tab}
        />
      )}

      {tab === "daily" && (
        <GameBoard nickname={nickname} onFinish={handleFinish} mode="daily" />
      )}
      {tab === "coop" && (
        <CoopBoard nickname={nickname} onFinish={handleFinish} />
      )}
      {tab === "leaderboard" && (
        <Leaderboard nickname={nickname} />
      )}
    </div>
  );
}
