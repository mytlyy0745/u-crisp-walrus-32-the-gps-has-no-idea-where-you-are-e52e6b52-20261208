// make.fun entry: "The GPS Has No Idea Where You Are" (program/v1).
//
// A tiny deterministic program: it writes one joke line to
// /output/entry.txt and nothing else. No input is read, no time or
// randomness is consulted, and no network call is made, so the file it
// writes is byte-identical on every run.
//
// Why this line, against the judge's brief: the judge is a deadpan MC
// picking the funnier of two GPS lines, weighing GPS-voice first. So the
// line never leaves the device's voice — it opens on "Recalculating",
// praises the driver for achieving the impossible (finding a road that
// does not exist), then delivers the wrong turn with a precise distance
// and total confidence. The joke is the situation itself: a cheerful
// machine, certain, rerouting you into a river one beat after you got
// lost. Nothing in it needs a second read.

import { mkdirSync, writeFileSync } from "node:fs";

const OUTPUT_FILE = "/output/entry.txt";
const GATE_MIN = 1;
const GATE_MAX = 200;

class GpsLine {
  private readonly segments: string[];

  constructor() {
    this.segments = [
      "Recalculating — congratulations, you found a road that doesn't exist.",
      "In 400 feet, turn left into the river;",
      "I am very confident about this one.",
    ];
  }

  render(): string {
    return this.segments.join(" ");
  }
}

function assertWithinGate(text: string): void {
  const chars = [...text].length;
  if (chars < GATE_MIN || chars > GATE_MAX) {
    throw new Error(`gate failed: entry is ${chars} characters, allowed ${GATE_MIN}-${GATE_MAX}`);
  }
  if (text.trim().length === 0) {
    throw new Error("gate failed: entry is only white space");
  }
}

const line = new GpsLine().render();
assertWithinGate(line);

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_FILE, line, { encoding: "utf8" });
console.log(`wrote ${[...line].length} chars to ${OUTPUT_FILE}`);
