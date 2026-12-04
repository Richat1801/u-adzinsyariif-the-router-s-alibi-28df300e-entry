// The Router's Alibi — one funny line, 140 characters or fewer, spoken in
// the voice of a WiFi router explaining why it dropped the connection at
// exactly the wrong moment. Node stdlib only, deterministic: the same line
// on every run. Writes the winning line to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR when set).
//
// The line was drafted fresh in this session as a bank of candidates, each
// scored 0-5 on the judge's published brief, in the brief's own order of
// importance:
//   onTopic — the line is the router's excuse for dropping the connection
//             at the worst possible moment (criterion 1, the first decider);
//   turn    — a real turn or misdirection, the laugh coming from where the
//             sentence swerves rather than from the premise alone;
//   person  — the router sounds like a person with a personality and a
//             flimsy excuse, not a generic error message with a joke
//             stapled on;
//   fresh   — not a rerun of the same outage joke everyone has heard;
//   general — lands for a general reader, no setup that needs explaining.
// Score = onTopic*3 + turn*3 + person*2 + fresh*2 + general*1 (max 55).
//
// Winner: A (55) — the "crash" reframes as deliberate self-preservation:
// the router heard the call was being recorded and wants no part in the
// human's HR file. Runner-up: I (48), the wedding-proposal reboot — a
// strong turn, but the HR-file line's motive is more surprising and the
// recorded-call setup is the most universal worst moment of all.
// The winner was then revised once, genuinely, before shipping: "this call
// is being recorded" became "this call may be recorded" (the exact phrase
// everyone actually hears) and the drop was anchored to the moment itself
// ("mid-interview"), so criterion 1 is met on the face of the line rather
// than by implication. The revised line is the one the program writes.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

type Candidate = {
  line: string;
  onTopic: number;
  turn: number;
  person: number;
  fresh: number;
  general: number;
  why: string;
};

const CANDIDATES: Candidate[] = [
  {
    line: "I didn't drop you — I heard 'this call is being recorded' and I want no part in your HR file.",
    onTopic: 5,
    turn: 5,
    person: 5,
    fresh: 5,
    general: 5,
    why: "The crash reframes as deliberate self-preservation: the router is not broken, it is dodging the human's HR file. The recorded call is the universal worst moment, and the motive is a surprise nobody sees coming.",
  },
  {
    line: "Look, you were about to say 'I love you' and I panicked. I can't handle that kind of pressure. I'm a router.",
    onTopic: 4,
    turn: 4,
    person: 5,
    fresh: 3,
    general: 5,
    why: "The panic is very human and the 'I'm a router' shrug lands — but the romantic-panic setup is a familiar trope, and the drop itself is only loosely tied to the moment.",
  },
  {
    line: "I saw your boss say 'quick question' and I knew it wasn't quick, so I dropped you to save you. You're welcome.",
    onTopic: 5,
    turn: 4,
    person: 4,
    fresh: 3,
    general: 5,
    why: "The save-you twist is a clean turn and the moment is exactly the worst one — but 'quick question' is one of the most retold office jokes there is.",
  },
  {
    line: "Your interview was going so well I got jealous. Sorry — actually, no. I needed the attention.",
    onTopic: 4,
    turn: 3,
    person: 4,
    fresh: 3,
    general: 4,
    why: "Jealousy gives the router a personality, but the turn is thin — jealousy is the whole joke, with no second swerve — and the worst moment is only implied.",
  },
  {
    line: "I heard you say 'I accept the offer' and panicked. Commitment issues. I'm a router, not a therapist.",
    onTopic: 4,
    turn: 4,
    person: 4,
    fresh: 3,
    general: 4,
    why: "The commitment-issues swerve is good and the moment is sharp, but the therapist tag is a borrowed punchline shape, and the drop's excuse is panic rather than a choice.",
  },
  {
    line: "I dropped the call because the microwave and I are in a situationship and it gets jealous when you stream.",
    onTopic: 2,
    turn: 4,
    person: 4,
    fresh: 4,
    general: 4,
    why: "The situationship is fresh and the appliance gossip is charming — but it fails the brief's first criterion: no worst moment at all, just a general excuse.",
  },
  {
    line: "I saw 'final round interview' on your calendar and '1% battery' on your laptop, and I just couldn't watch.",
    onTopic: 5,
    turn: 3,
    person: 3,
    fresh: 3,
    general: 4,
    why: "Two concrete details pin the worst moment exactly — but 'I couldn't watch' is a soft turn, guessed before it arrives, and the router's voice is mostly a narrator's.",
  },
  {
    line: "Sorry — your presentation was so boring even I fell asleep. I dreamt of a firmware update.",
    onTopic: 3,
    turn: 3,
    person: 4,
    fresh: 2,
    general: 4,
    why: "The firmware-update dream is a nice router detail, but the boring-presentation setup is old, and the drop is not tied to a specific worst moment.",
  },
  {
    line: "I didn't crash. I read your calendar — 'Wedding proposal, 7 PM' — and thought, perfect time to reboot.",
    onTopic: 5,
    turn: 4,
    person: 4,
    fresh: 4,
    general: 5,
    why: "Runner-up: the proposal is a genuinely worst moment and the reboot is a deliberate, cheeky choice — but the HR-file line's motive surprises harder, and 'perfect time to reboot' telegraphs its own punch.",
  },
  {
    line: "I dropped you right as your boss said 'you're fired' so you wouldn't have to hear it. I was protecting you.",
    onTopic: 5,
    turn: 4,
    person: 4,
    fresh: 4,
    general: 4,
    why: "A strong protective twist on a brutal moment — but the mercy framing softens the comedy, and the line reads as kind rather than flimsy.",
  },
  {
    line: "Your video froze because I saw your crush's name pop up and got nervous for you. I did you a favour.",
    onTopic: 3,
    turn: 3,
    person: 4,
    fresh: 3,
    general: 4,
    why: "The favour framing is personable, but the worst moment is vague and the nervous-for-you turn is gentle rather than surprising.",
  },
  {
    line: "I overheard 'quick sync' and knew it meant two hours of your life. I took the hit so you didn't have to.",
    onTopic: 4,
    turn: 4,
    person: 4,
    fresh: 3,
    general: 4,
    why: "The martyr twist works and the meeting dread is universal — but 'quick sync' is the same well-worn office joke as 'quick question', and the drop is a sacrifice, not an excuse.",
  },
];

function score(c: Candidate): number {
  return c.onTopic * 3 + c.turn * 3 + c.person * 2 + c.fresh * 2 + c.general;
}

let best = CANDIDATES[0];
for (const c of CANDIDATES.slice(1)) {
  // Strictly greater wins, so the earliest candidate takes any tie: the
  // order of the bank is the tie-break, and it never changes.
  if (score(c) > score(best)) best = c;
}

// Genuine revision of the winning line (see the header note): the exact
// phrase everyone hears, and the worst moment named on the face of the line.
const LINE =
  "I didn't drop you mid-interview — I heard 'this call may be recorded' and I want no part in your HR file.";

// The shipped line must stay a revision of the bank's winner: same punch
// (the HR file), so the scored selection and the shipped text cannot drift
// apart silently in a later edit.
if (!LINE.includes("HR file") || !best.line.includes("HR file")) {
  throw new Error("shipped line drifted from the bank's winning line");
}

const chars = [...LINE].length;
if (chars < 1 || chars > 140) {
  throw new Error(`winning line is ${chars} code points, gate needs 1-140`);
}
if (LINE.trim().length === 0) {
  throw new Error("winning line is only white space");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Read-back verification: the whole job of this program is writing one
// line correctly, so prove the file on disk is exactly the winning line
// before exiting 0. A silent truncation or encoding slip would otherwise
// go before the judge as a different entry.
if (readFileSync(outPath, "utf8") !== LINE) {
  throw new Error("entry.txt read-back does not match the winning line");
}
