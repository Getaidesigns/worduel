# Worduel 🟩🟨⬛

A daily word-guessing game with competitive and co-op modes — perfect for sharing with your WhatsApp group.

## Features

- **Daily Mode** — Everyone plays the same word each day. Scores go to the leaderboard.
- **Co-op Mode** — Share one board. Take turns with your group to solve together.
- **Leaderboard** — See who solved it in fewest guesses.
- **WhatsApp Sharing** — One tap to share your emoji score grid to any chat.
- **Nickname-based** — No sign-up required. Just enter a nickname and play.

## Tech Stack

- [Next.js 14](https://nextjs.org/)
- React 18
- localStorage for game state & leaderboard
- Zero external dependencies for gameplay

---

## Getting Started Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## Deploy to Vercel

### Option 1: Vercel CLI (fastest)

```bash
npm install -g vercel
vercel
```

Follow the prompts — it auto-detects Next.js.

### Option 2: GitHub + Vercel Dashboard

1. Push this folder to a GitHub repo:
   ```bash
   git init
   git add .
   git commit -m "Initial Worduel commit"
   git remote add origin https://github.com/YOUR_USERNAME/worduel.git
   git push -u origin main
   ```

2. Go to [vercel.com](https://vercel.com) → **New Project** → Import your repo.

3. Vercel auto-detects Next.js. Click **Deploy**.

4. Done! You'll get a URL like `worduel.vercel.app`. Share it in your WhatsApp group!

---

## Sharing with Your WhatsApp Group

1. Deploy to Vercel to get your URL
2. Send the link to your group
3. Everyone opens it in their browser (no app install needed)
4. After solving, tap **"Share to WhatsApp"** to post your score grid

---

## Customizing the Word List

Edit `lib/words.js` to add or remove words from the `WORDS` array. Words must be exactly **5 letters**.

## Changing the Daily Word Rotation

The daily word is selected in `lib/words.js` → `getDailyWord()`. It cycles through the word list based on days since Jan 1, 2024. You can adjust the epoch date to reset the rotation.

---

## Notes

- The leaderboard is **local** (localStorage) — everyone shares scores only if on the same browser session or device. For a true shared leaderboard, you'd add a backend (e.g. Vercel KV, Supabase, or PlanetScale).
- Co-op mode works locally — for true real-time co-op across devices, a WebSocket backend would be needed.

---

## License

Open source. Not affiliated with the New York Times or the original Wordle.
