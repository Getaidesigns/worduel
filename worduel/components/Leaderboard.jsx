import { useState, useEffect } from "react";
import { loadLeaderboard } from "../lib/gameState";

export default function Leaderboard({ nickname }) {
  const [board, setBoard] = useState([]);

  useEffect(() => {
    setBoard(loadLeaderboard());
    const interval = setInterval(() => setBoard(loadLeaderboard()), 5000);
    return () => clearInterval(interval);
  }, []);

  const today = new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });
  const rankColors = ["gold", "silver", "bronze"];
  const rankIcons = ["🥇", "🥈", "🥉"];

  return (
    <div className="leaderboard">
      <div className="leaderboard-title">Leaderboard</div>
      <div className="leaderboard-date">{today}</div>

      {board.length === 0 ? (
        <div className="lb-empty">
          No scores yet today.<br />Be the first to play!
        </div>
      ) : (
        board.map((entry, i) => (
          <div key={entry.nickname} className={`lb-row ${entry.nickname === nickname ? "me" : ""}`}>
            <div className={`lb-rank ${rankColors[i] || ""}`}>
              {i < 3 ? rankIcons[i] : i + 1}
            </div>
            <div className="lb-name">
              {entry.nickname}
              {entry.nickname === nickname && <span style={{ color: "var(--accent3)", marginLeft: "0.5rem", fontSize: "0.75rem" }}>YOU</span>}
            </div>
            <div className="lb-guesses">
              {entry.won ? `${entry.guesses}/6` : "X/6"}
            </div>
            <div className="lb-status">{entry.won ? "✅" : "❌"}</div>
          </div>
        ))
      )}

      <div style={{ marginTop: "1.5rem", padding: "1rem", background: "var(--bg2)", borderRadius: "10px", border: "1px solid var(--border)", fontSize: "0.78rem", color: "var(--text-dim)", lineHeight: 1.6 }}>
        💡 <strong style={{ color: "var(--text)" }}>Share the link</strong> with your WhatsApp group. Everyone plays the same word — lowest guesses wins!
      </div>
    </div>
  );
}
