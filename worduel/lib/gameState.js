import { getDailyWord, evaluateGuess } from "./words";

export function getTodayKey() {
  return new Date().toISOString().slice(0, 10);
}

export function loadPlayerState(nickname) {
  if (typeof window === "undefined") return null;
  const key = `worduel_${nickname}_${getTodayKey()}`;
  const saved = localStorage.getItem(key);
  return saved ? JSON.parse(saved) : null;
}

export function savePlayerState(nickname, state) {
  if (typeof window === "undefined") return;
  const key = `worduel_${nickname}_${getTodayKey()}`;
  localStorage.setItem(key, JSON.stringify(state));
}

export function loadLeaderboard() {
  if (typeof window === "undefined") return [];
  const key = `worduel_leaderboard_${getTodayKey()}`;
  const saved = localStorage.getItem(key);
  return saved ? JSON.parse(saved) : [];
}

export function saveToLeaderboard(nickname, guesses, won) {
  if (typeof window === "undefined") return;
  const key = `worduel_leaderboard_${getTodayKey()}`;
  const board = loadLeaderboard();
  const existing = board.findIndex(e => e.nickname === nickname);
  const entry = { nickname, guesses: guesses.length, won, time: Date.now() };
  if (existing >= 0) board[existing] = entry;
  else board.push(entry);
  board.sort((a, b) => {
    if (a.won && !b.won) return -1;
    if (!a.won && b.won) return 1;
    return a.guesses - b.guesses || a.time - b.time;
  });
  localStorage.setItem(key, JSON.stringify(board));
}

export function loadCoopState() {
  if (typeof window === "undefined") return null;
  const key = `worduel_coop_${getTodayKey()}`;
  const saved = localStorage.getItem(key);
  return saved ? JSON.parse(saved) : { guesses: [], contributors: [] };
}

export function saveCoopGuess(nickname, guess) {
  if (typeof window === "undefined") return null;
  const key = `worduel_coop_${getTodayKey()}`;
  const state = loadCoopState();
  const answer = getDailyWord();
  const result = evaluateGuess(guess, answer);
  state.guesses.push({ nickname, guess, result });
  state.contributors.push(nickname);
  const won = result.every(r => r === "correct");
  const lost = state.guesses.length >= 6 && !won;
  state.finished = won || lost;
  state.won = won;
  localStorage.setItem(key, JSON.stringify(state));
  return state;
}

export function getNickname() {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("worduel_nickname");
}

export function setNickname(name) {
  if (typeof window === "undefined") return;
  localStorage.setItem("worduel_nickname", name);
}
