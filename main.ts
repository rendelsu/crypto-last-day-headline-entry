import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

process.umask(0o022);

const headline =
  "Bitcoin Hits $0; Holders Call It the Dip of a Lifetime and Ask Where to Buy More";

const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true, mode: 0o755 });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, headline + "\n", "utf8");
chmodSync(outFile, 0o644);
