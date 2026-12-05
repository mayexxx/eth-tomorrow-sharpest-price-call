import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';

const call = "ETH closes December 6 at $1,170–$1,190: BTC's -17% crash drags ETH below its $1,253.92 intraday low as leveraged longs keep unwinding. A daily close above $1,380 invalidates the call.";
const characters = Array.from(call).length;
if (characters < 1 || characters > 300 || !call.trim()) {
  throw new Error('Entry must contain 1–300 characters and cannot be blank.');
}
const outputPath = process.argv[2] ?? '/output/entry.txt';
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, call, 'utf8');
