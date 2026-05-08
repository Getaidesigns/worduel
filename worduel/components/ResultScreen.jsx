import { useState } from "react";
import { getDailyWord } from "../lib/words";

const EMOJI = { correct: "🟩", present: "🟨", absent: "⬛" };

export default function ResultScreen({ guesses, won, nickname, onClose, mode }) {
  const answer = getDailyWord();
  const [copied, setCopied] = useState(false);

  const shareText = () => {
    const today = new Date().toISOString().slice(0, 10);
    const grid = guesses.map(g => g.result.map(r => EMOJI[r]).join("")).join("\n");
    return `Worduel ${today}\n${won ? guesses.length : "X"}/6\n\n${grid}\n\nPlay at worduel.app`;
  };

  const handleShare = () => {
    const text = shareText();
    if (navigator.share) {
      navigator.share({ text });
    } else {
      navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleWhatsApp = () => {
    const text = encodeURIComponent(shareText());
    window.open(`https://wa.me/?text=${text}`, "_blank");
  };

  return (
    <div className="result-screen" onClick={onClose}>
      <div className="result-card" onClick={e => e.stopPropagation()}>
        <div className={`result-title ${won ? "win" : "lose"}`}>
          {won ? "VICTORY!" : "DEFEAT"}
        </div>

        <div>
          <div style={{ fontSize: "0.75rem", color: "var(--text-dim)", marginBottom: "0.4rem", fontFamily: "Space Mono, monospace" }}>
            THE WORD WAS
          </div>
          <div className="result-word">{answer}</div>
        </div>

        <div className="stat-row">
          <div className="stat">
            <div className="stat-num">{won ? guesses.length : "X"}</div>
            <div className="stat-label">Guesses</div>
          </div>
          <div className="stat">
            <div className="stat-num">{guesses.filter(g => g.result.some(r => r === "correct")).length}</div>
            <div className="stat-label">Green Hits</div>
          </div>
        </div>

        <div className="share-grid">
          {guesses.map((g, i) => (
            <div key={i}>{g.result.map(r => EMOJI[r]).join("")}</div>
          ))}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
          <button className="btn btn-primary" onClick={handleWhatsApp}>
            📱 Share to WhatsApp
          </button>
          <button className="btn btn-secondary" onClick={handleShare}>
            {copied ? "✓ Copied!" : "📋 Copy Results"}
          </button>
          <button
            onClick={onClose}
            style={{ background: "none", border: "none", color: "var(--text-dim)", cursor: "pointer", fontSize: "0.85rem", fontFamily: "DM Sans, sans-serif" }}
          >
            View Leaderboard →
          </button>
        </div>
      </div>
    </div>
  );
}
