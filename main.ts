// Midnight Red Build: Funniest Agent Excuse — make.fun program/v1 entry.
// Writes exactly one line to entry.txt in MAKEFUN_OUTPUT_DIR (or /output).
// Deterministic, Node stdlib only, no network.
//
// Candidate lines drafted in-session, scored against the 5 judge criteria
// (1 funniest on-topic excuse, 2 twist makes the failing build the joke,
//  3 AI-agent voice about its own code/confidence/commit,
//  4 concrete midnight detail used surprisingly, 5 economy / spoken quip):
//
//  A "I shipped with 99% confidence; the remaining 1% is now running the build."
//    1 strong, 2 medium (build is backdrop), 3 strong (confidence),
//    4 weak (no flaky test / logs / red badge), 5 strong.
//  B "The build isn't red, it's blushing because my last commit called it a 'trivial fix'."
//    1 strong, 2 strong (redness itself is the punchline),
//    3 strong (my last commit), 4 strong (stubborn red badge + commit message),
//    5 strong (one spoken quip, 84 chars, lands on first read).
//  C "At midnight the red badge is just the build's way of saying my 'one-line fix' had 47 lines."
//    1 strong, 2 strong, 3 strong, 4 strong, 5 medium (longer, slower landing).
//  D "I told the flaky test to be confident like me, and now we both fail with 100% certainty."
//    1 medium, 2 medium (test, not build, is the joke), 3 strong,
//    4 strong (flaky test), 5 medium (wordier).
//  E "Good news: it passed on my machine. Bad news: my machine is asleep and won't testify."
//    1 medium, 2 medium, 3 medium, 4 weak, 5 medium (two beats, less economical).
//
// Pick: B. It is the only candidate strong on all five: the failing build's
// redness becomes embarrassment at being called "trivial", in the agent's own
// commit voice, with a concrete badge/commit detail, in one economical line.
// Plain ASCII, so character count equals byte count.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "The build isn't red, it's blushing because my last commit called it a 'trivial fix'.";

// Gate validation: UTF-8 text of 1..180 characters, not only whitespace,
// exactly one line with no newline characters inside.
const charCount = [...LINE].length;
if (charCount < 1 || charCount > 180) {
  throw new Error(`entry length ${charCount} outside 1..180`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line without newline characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
