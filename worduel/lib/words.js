export const WORDS = [
  "CRANE","SLATE","TRACE","LEAST","STARE","SNARE","SPARE","SHARE","SHORE","SCORE",
  "STORE","STONE","STOLE","SMOKE","SPOKE","SPORE","SPORT","SNORT","SHORT","SHIRT",
  "SHIFT","SWIFT","SWIRL","SWAMP","STAMP","STUMP","SLUMP","CLUMP","CLUNK","CHUNK",
  "THINK","THING","THINE","SHINE","SPINE","SWINE","SWIPE","GRIPE","GRAPE","GRACE",
  "BRACE","BRAVE","CRAVE","CRIME","CHIME","CLIMB","CLAIM","CHAIR","CHAIN","CHINA",
  "CHART","CHARM","CHARY","CHASM","CHEAP","CHEAT","CHECK","CHEEK","CHESS","CHEST",
  "PLANT","PLANE","PLACE","PLANK","BLANK","BLAND","BLEND","BLEED","BREED","BREAD",
  "BREAK","TREAD","DREAD","DREAM","CREAM","CREAK","FREAK","FREAK","FREAK","FIELD",
  "FIEND","BLEND","SLEND","TREND","SPEND","BLEND","FRONT","FROST","BROIL","GROIN",
  "BRINK","DRINK","DRONE","DROVE","GROVE","PROVE","PRUNE","PLUME","FLUME","FLUTE",
  "FLUKE","FLUNK","CHUNK","FLANK","BLANK","CLANK","CLANG","CLANG","CLAMP","CRAMP",
  "TRAMP","TRUMP","STRUM","SHRUG","SHRUB","SCRUB","SCRUM","SCRAP","STRAP","STRAY",
  "SPRAY","SPRAT","SPLIT","SPOOL","SPOON","BLOOD","FLOOD","FLOOR","FLOUR","FLOWN",
  "BLOWN","CLOWN","CROWN","FROWN","BROWN","PROWL","GROWL","GROWL","GROUT","TROUT",
  "SCOUT","SCOUR","FLOUR","FLOOR","BLOOM","BROOM","BROOD","FLOOD","BLOOD","STOOD",
  "STOOL","DROOL","DROOP","TROOP","TROMP","STOMP","STOIC","TONIC","SONIC","IRONY",
  "IVORY","STORY","GLORY","GLOAT","BLOAT","FLOAT","FLOSS","GLOSS","GROSS","CROSS",
  "GROAN","GROIN","DOING","GOING","OZONE","CLONE","PHONE","SHONE","ALONE","ATONE",
  "AFOOT","ALOFT","ALOOF","PROOF","SPOOF","SNOOP","STOOP","DROOP","DROOL","CRUEL",
  "DWELL","DWELT","SMELT","SMEAR","CLEAR","CLEAT","PLEAT","PLEAD","BRAID","BRAIN",
  "GRAIN","TRAIN","TRAIL","TRIAL","TRIAD","TIARA","TIARA","TIARA","TIARA","TIARA",
  "WORLD","SWORE","SWORD","WORDS","WORSE","WORST","WORTH","WRATH","WATCH","MATCH",
  "PATCH","BATCH","CATCH","LATCH","NOTCH","BOTCH","BOTCH","TOUCH","COUCH","POUCH",
  "VOUCH","MOURN","BOURN","BURNS","BURPS","BURLY","BURL","BURNS","BURST","FIRST",
  "THIRST","THIRD","THREE","THREW","SHREW","SHRED","TREAD","BREAK","GREAT","GREET",
  "GREED","CREED","FREED","TREED","BREED","BLEED","BLEED","SPEED","STEED","STEEL",
  "STEEP","SLEEP","SLEEK","CREEK","CREEK","CHEEK","CHEEP","CHEAP","CHEAT","WHEAT",
  "SWEAT","TREAT","TREAD","TREAD","BREAD","DREAD","DREAM","STEAM","SCREAM","CREAM",
  "STEAK","SNEAK","SPEAK","SPEAR","SMEAR","SHEAR","SHEAR","CLEAR","CLEARS","CLEANS"
].map(w => w.slice(0,5)).filter((v,i,a) => v.length===5 && a.indexOf(v)===i);

export function getDailyWord() {
  const epoch = new Date("2024-01-01");
  const today = new Date();
  const diff = Math.floor((today - epoch) / (1000 * 60 * 60 * 24));
  return WORDS[diff % WORDS.length];
}

export function evaluateGuess(guess, answer) {
  const result = Array(5).fill("absent");
  const answerArr = answer.split("");
  const guessArr = guess.split("");
  const used = Array(5).fill(false);

  // First pass: correct
  guessArr.forEach((l, i) => {
    if (l === answerArr[i]) {
      result[i] = "correct";
      used[i] = true;
    }
  });

  // Second pass: present
  guessArr.forEach((l, i) => {
    if (result[i] === "correct") return;
    const j = answerArr.findIndex((a, idx) => a === l && !used[idx]);
    if (j !== -1) {
      result[i] = "present";
      used[j] = true;
    }
  });

  return result;
}

export function isValidWord(word) {
  return WORDS.includes(word.toUpperCase());
}
