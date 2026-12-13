// Your Game Character's One-Line Yelp Review of How You Play
//
// Method (reinforcement-learning one-liner recipe):
// 1. Generate candidates across several families of player habits, not just
//    the examples in the brief, so the final line is not the stock joke every
//    other entrant reaches for (spike pit, potion hoard, rage quit).
// 2. Score every candidate on the five axes a pairwise judge rewards:
//    wit, realism (a player habit people recognise), specificity (a concrete
//    number, object or scene), timing (twist lands in the last clause) and
//    voice (it sounds like the character, not a narrator).
// 3. Rank by total, run a pairwise tournament among the top five, then
//    compress the winner three ways and keep the version that loses nothing.
// 4. Self-check the gate: exactly one line, 1-199 characters, star-rating
//    energy up front, one concrete habit, joke in the final clause.
// Target length 75-130 characters: long enough for a scene and a twist,
// short enough that the punchline is the last thing read.

type Scores = {
  wit: number;
  realism: number;
  specificity: number;
  timing: number;
  voice: number;
};

type Candidate = {
  family: string;
  line: string;
  scores: Scores;
  note: string;
};

const candidates: Candidate[] = [
  // Family: respawning into the same death
  {
    family: "respawn",
    line: "★★☆☆☆ Walked me into the same spike pit 14 times, blamed lag every time. I have died more often than the villain.",
    scores: { wit: 8, realism: 9, specificity: 9, timing: 8, voice: 8 },
    note: "Strong and concrete, but the spike-pit-plus-lag joke is the first one everyone writes.",
  },
  {
    family: "respawn",
    line: "★☆☆☆☆ Respawns me at the boss door with 3 HP and full confidence. Optimism is not a healing item.",
    scores: { wit: 8, realism: 8, specificity: 8, timing: 9, voice: 8 },
    note: "Deadpan closer, slightly abstract compared with a physical scene.",
  },
  {
    family: "respawn",
    line: "★★☆☆☆ Died to the tutorial slime, twice, then lowered the difficulty and told friends it was broken.",
    scores: { wit: 7, realism: 8, specificity: 7, timing: 7, voice: 7 },
    note: "Recognisable, but the character disappears from the joke.",
  },
  {
    family: "respawn",
    line: "★☆☆☆☆ Uses me as a trap detector. Every corridor, I go first. Every corridor, I come back shorter.",
    scores: { wit: 8, realism: 7, specificity: 6, timing: 8, voice: 9 },
    note: "Great voice, weaker concrete anchor.",
  },

  // Family: left AFK / paused mid-danger
  {
    family: "afk-pause",
    line: "★☆☆☆☆ Left me AFK in a boss fight for 40 minutes. I came back to a loading screen and trust issues.",
    scores: { wit: 7, realism: 9, specificity: 8, timing: 7, voice: 7 },
    note: "AFK is in the brief, so the field will be full of it.",
  },
  {
    family: "afk-pause",
    line: "★★☆☆☆ Paused mid-dragon-attack for 23 minutes to answer texts. I held that heroic pose until my arms gave up.",
    scores: { wit: 9, realism: 9, specificity: 9, timing: 8, voice: 9 },
    note: "Fresh angle: the pause menu as physical suffering. Very visual.",
  },
  {
    family: "afk-pause",
    line: "★★★☆☆ Went to make tea during my execution cutscene. Returned in time to loot me. Efficient, I suppose.",
    scores: { wit: 8, realism: 7, specificity: 7, timing: 8, voice: 8 },
    note: "Dry, but tea is a smaller anchor than the dragon pause.",
  },
  {
    family: "afk-pause",
    line: "★☆☆☆☆ Left me standing in lava while choosing a playlist. The soundtrack was not worth it.",
    scores: { wit: 7, realism: 7, specificity: 6, timing: 8, voice: 7 },
    note: "Fine, generic.",
  },

  // Family: hoarding loot
  {
    family: "loot",
    line: "★★☆☆☆ Hoards 99 health potions and dies holding every one. Apparently saving them for the sequel.",
    scores: { wit: 8, realism: 10, specificity: 9, timing: 8, voice: 7 },
    note: "Universally true, which is exactly why it is stock.",
  },
  {
    family: "loot",
    line: "★☆☆☆☆ Loots every corpse, barrel and stranger's house, then acts shocked I cannot run. I am not the hero. I am storage.",
    scores: { wit: 9, realism: 9, specificity: 8, timing: 9, voice: 9 },
    note: "The storage twist reframes the character's whole job. Long, needs compression.",
  },
  {
    family: "loot",
    line: "★★☆☆☆ Sold my legendary sword to buy a hat with +2 charisma. We are feared no longer, but we are adorable.",
    scores: { wit: 8, realism: 7, specificity: 8, timing: 8, voice: 8 },
    note: "Charming, lower stakes.",
  },
  {
    family: "loot",
    line: "★☆☆☆☆ Feeds me 40 raw potatoes mid-battle and calls it strategy. The dragon was not my biggest problem.",
    scores: { wit: 8, realism: 8, specificity: 9, timing: 8, voice: 8 },
    note: "Skyrim-flavoured; the cheese-wheel family is crowded.",
  },

  // Family: skipping cutscenes / save-scumming dialogue
  {
    family: "dialogue",
    line: "★★★☆☆ Skips every cutscene, then asks who betrayed us. Sir, that was your brother. Twice.",
    scores: { wit: 9, realism: 9, specificity: 7, timing: 9, voice: 9 },
    note: "Clean two-beat joke; brother reveal is a familiar twist.",
  },
  {
    family: "dialogue",
    line: "★★☆☆☆ Reloads every conversation until I sound charming. I have accidentally proposed to this merchant nine times.",
    scores: { wit: 10, realism: 9, specificity: 9, timing: 9, voice: 9 },
    note: "Save-scumming as social damage. The merchant has seen things. Differentiated from the brief's examples.",
  },
  {
    family: "dialogue",
    line: "★★☆☆☆ Saves before every door, reloads after every choice. I have lived this Tuesday 31 times.",
    scores: { wit: 9, realism: 8, specificity: 9, timing: 9, voice: 8 },
    note: "Groundhog twist is elegant; slightly less character voice than the merchant.",
  },
  {
    family: "dialogue",
    line: "★☆☆☆☆ Picks the rudest dialogue option, then acts surprised the guards know my name. They have a poster now.",
    scores: { wit: 8, realism: 8, specificity: 7, timing: 8, voice: 8 },
    note: "Poster detail is nice, setup is longer than payoff.",
  },

  // Family: rage quitting
  {
    family: "rage-quit",
    line: "★☆☆☆☆ Rage-quit at 2% boss health, returned in 4 minutes. We both pretend it never happened.",
    scores: { wit: 8, realism: 9, specificity: 9, timing: 8, voice: 8 },
    note: "The mutual-pretence closer is humane and funny; rage quit is brief-listed.",
  },
  {
    family: "rage-quit",
    line: "★★☆☆☆ Threw the controller, apologised to the controller, never to me. I was the one on fire.",
    scores: { wit: 9, realism: 8, specificity: 6, timing: 9, voice: 9 },
    note: "Excellent voice, thin concrete anchor.",
  },
  {
    family: "rage-quit",
    line: "★☆☆☆☆ Uninstalled the game over one puzzle, reinstalled by dinner. I unpacked twice that day.",
    scores: { wit: 8, realism: 7, specificity: 7, timing: 8, voice: 8 },
    note: "Sweet, smaller scene.",
  },

  // Family: how the player moves the character
  {
    family: "movement",
    line: "★★☆☆☆ Runs me into walls while reading the map. My nose has explored more of this kingdom than I have.",
    scores: { wit: 9, realism: 9, specificity: 7, timing: 9, voice: 9 },
    note: "Physical comedy with a map-reading habit everyone recognises.",
  },
  {
    family: "movement",
    line: "★★★☆☆ Jumps everywhere instead of walking, even at funerals. We arrive breathless and emotionally unavailable.",
    scores: { wit: 8, realism: 9, specificity: 6, timing: 8, voice: 8 },
    note: "Funeral detail carries it; no number anchor.",
  },
  {
    family: "movement",
    line: "★★☆☆☆ Makes me sprint through my own wedding. Apparently romance has a stamina bar.",
    scores: { wit: 8, realism: 7, specificity: 6, timing: 9, voice: 8 },
    note: "Stamina-bar closer is neat, scene is niche.",
  },
  {
    family: "movement",
    line: "★☆☆☆☆ Crouches behind every crate in town, including the bakery. The baker has started crouching back.",
    scores: { wit: 9, realism: 8, specificity: 7, timing: 9, voice: 8 },
    note: "Baker crouching back is a lovely image; stealth habit is less universal.",
  },
  {
    family: "movement",
    line: "★★☆☆☆ Dresses me in mismatched armour for the stats, then screenshots me like it was fashion. It was not.",
    scores: { wit: 7, realism: 9, specificity: 6, timing: 7, voice: 8 },
    note: "True for every RPG player, punchline is mild.",
  },
];

// --- Ranking ---------------------------------------------------------------
function total(c: Candidate): number {
  const s = c.scores;
  return s.wit + s.realism + s.specificity + s.timing + s.voice;
}

const ranked = [...candidates].sort((a, b) => total(b) - total(a));
const topFive = ranked.slice(0, 5);

// --- Pairwise tournament among the top five ---------------------------------
// Each pairing is judged the way the brief describes: wit, the character's
// voice, specificity, and how well the joke lands. Scores break ties only;
// the written reason is the actual decision, recorded so the choice is
// auditable rather than a bare argmax.
type Match = { a: string; b: string; winner: string; reason: string };

function byFragment(fragment: string): Candidate {
  const found = candidates.find((c) => c.line.includes(fragment));
  if (!found) throw new Error(`candidate not found: ${fragment}`);
  return found;
}

const merchant = byFragment("proposed to this merchant");
const dragonPause = byFragment("mid-dragon-attack");
const storage = byFragment("I am storage");
const tuesday = byFragment("lived this Tuesday");
const walls = byFragment("into walls");

const matches: Match[] = [
  {
    a: storage.line,
    b: tuesday.line,
    winner: storage.line,
    reason:
      "Both reframe the character's existence, but storage names a physical burden the player caused; Tuesday is cleverer than it is felt.",
  },
  {
    a: dragonPause.line,
    b: walls.line,
    winner: dragonPause.line,
    reason:
      "Wall-running is funnier visually, the dragon pause is more specific (23 minutes, texts) and the suffering is the character's own.",
  },
  {
    a: merchant.line,
    b: storage.line,
    winner: merchant.line,
    reason:
      "Storage is a great closer, yet looting is a brief-listed habit. Save-scummed proposals are a habit nobody listed, with a victim who remembers every timeline.",
  },
  {
    a: merchant.line,
    b: dragonPause.line,
    winner: merchant.line,
    reason:
      "Closest match. The pause wins on scene, the merchant wins on twist: nine accidental proposals escalates past the setup, while sore arms merely completes it.",
  },
];

// Sanity: the tournament winner must also be a top-five candidate, otherwise
// the scoring and the pairwise judgement disagree and the pick is suspect.
const winnerLine = matches[matches.length - 1].winner;
if (!topFive.some((c) => c.line === winnerLine)) {
  throw new Error("tournament winner is outside the scored top five");
}

// --- Compression: three versions of the winner -----------------------------
const compressions: { label: string; line: string; verdict: string }[] = [
  {
    label: "full",
    line: "★★☆☆☆ Reloads every conversation until I sound charming, and I have accidentally proposed to the same merchant nine times.",
    verdict: "Complete but the comma splice softens the two-beat timing.",
  },
  {
    label: "tight",
    line: "★★☆☆☆ Reloads every conversation until I sound charming. I have accidentally proposed to this merchant nine times.",
    verdict:
      "Two beats, habit then consequence, 'this merchant' implies he is standing right there. Nothing lost.",
  },
  {
    label: "minimal",
    line: "★★☆☆☆ Save-scums every chat for charm. I have proposed to this merchant nine times.",
    verdict: "Shorter, but 'save-scums' is jargon and dropping 'accidentally' drops the character's innocence.",
  },
];

const finalLine = compressions[1].line;

// --- Self-check gate --------------------------------------------------------
function check(line: string): void {
  if (line.includes("\n")) throw new Error("entry must be exactly one line");
  if (line.length < 1 || line.length > 199) {
    throw new Error(`entry length ${line.length} outside 1-199`);
  }
  if (!/^[★☆]{5} /.test(line)) {
    throw new Error("entry must open with a five-star rating");
  }
  // Target band from the method header: warn-level only, the hard gate is 199.
  if (line.length < 75 || line.length > 130) {
    throw new Error(`entry length ${line.length} outside target 75-130`);
  }
}

check(finalLine);

// --- Write the entry ---------------------------------------------------------
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), finalLine + "\n", "utf8");

console.log(`candidates: ${candidates.length} across ${new Set(candidates.map((c) => c.family)).size} families`);
console.log(`top score: ${total(ranked[0])} (${ranked[0].family})`);
console.log(`tournament matches: ${matches.length}`);
console.log(`entry (${finalLine.length} chars): ${finalLine}`);
