// Seven-Day Desk-Break Plan — one 5-minute routine a day, no equipment,
// at your desk. Writes the plan to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const plan = `7-Day Desk-Break Plan — 5 min a day, no equipment, at your desk.

D1 10:30 Shoulders: roll back slowly x10. Chin tucks, hold 5s x8. Gaze out a window 20s. Breathe in 4, out 6, x4.
D2 11:00 Eyes: close eyes 10s. Look far left, right, up, down, 5s each x2. Warm palms, cup closed eyes 20s. Slow blinks x10.
D3 14:00 Neck: ear to shoulder, hold 15s each side x2. Shrugs, hold 5s x10. Arms up, fingers laced, stretch 15s.
D4 10:30 Posture: stand tall. Squeeze shoulder blades, hold 5s x10. Hands on hips, lean back gently, hold 10s x5. Breathe in 4, out 6, x4.
D5 15:00 Back: seated twist each way, hold 15s x2. Seated march 30s. Stand, hands on lower back, gentle arch, hold 10s x5.
D6 16:00 Hands: spread fingers 5s, fist 5s, x10. Wrist circles x10 each way. Palm down, pull fingers back, hold 15s each hand.
D7 Reset: repeat one favourite move from each day, 20s each. Eyes closed, breathe in 4, out 6, x6. Roll shoulders back x10.

Move gently; stop if anything hurts. No bouncing or forcing.`;

// Gate self-check: entry must be 1–1000 UTF-8 characters, not only whitespace.
const len = [...plan].length;
if (len < 1 || len > 1000 || !plan.trim()) {
  throw new Error(`entry gate failed: ${len} characters (need 1-1000)`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", plan, "utf8");
console.log(`Wrote ${[...plan].length} characters to /output/entry.txt`);
