import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The phone's last words at 1% battery: a witness with secrets,
// judging its owner one final time. Written from scratch, no network.
const LINE =
  "I die knowing your passcode is your birthday. It always was. Goodbye, genius.";

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

function main(): void {
  const chars = [...LINE];
  if (chars.length < 1 || chars.length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${chars.length}`);
  }
  if (LINE.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  // Gate: valid UTF-8 (round-trip through a Buffer proves it).
  const bytes = Buffer.from(LINE, "utf8");
  if (bytes.toString("utf8") !== LINE) {
    throw new Error("entry is not valid UTF-8");
  }

  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(OUT_FILE, bytes);

  // Verify by reading the file back.
  const written = readFileSync(OUT_FILE, "utf8");
  if (written !== LINE) {
    throw new Error("verification failed: written file does not match the line");
  }
  console.log(`Wrote ${chars.length} characters to ${OUT_FILE}`);
}

main();
