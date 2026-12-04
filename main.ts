// Bitcoin Price Call: One Number, One Case
// make.fun bounty u-azazex-bitcoin-price-call-one-number-one-case-95e06b78
// Target hour: 21:00 WIB (14:00 UTC), 5 Dec 2026.
// Blind round-1 cutoff: Fri 4 Dec 2026 21:38 WIB. Deadline: Sat 5 Dec 2026 20:49 WIB.
// The call: an 11% flush from $59.5k to a $50.7k low ($50,732), then a bounce
// to the 38.2% retracement of the drop: $50,732 + 0.382 x $8,825 = $54,103,
// rounded to the clean $54,100 call. Wrong if the $50.7k low breaks — then $48k.
// Writes the entry verbatim to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "BTC $54,100 at 21:00 WIB, 5 Dec 2026. After an 11% flush from $59.5k to a $50.7k low, price holds $52.6k with dip buyers defending $50k; a bounce to the 38.2% retracement of the drop lands at $54,100. Wrong if $50.7k breaks \u2014 then $48k is next.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Gate self-check: the entry must carry a $ price and the target hour,
// and stay within the 1–280 character gate, else refuse to write.
if (!ENTRY.includes("$") || !ENTRY.includes("21:00 WIB")) {
  console.error("entry missing required price or target hour");
  process.exit(1);
}
if (ENTRY.length < 1 || ENTRY.length > 280 || ENTRY.trim().length === 0) {
  console.error(`entry length ${ENTRY.length} outside the 1-280 gate`);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
process.stdout.write(ENTRY + "\n");
