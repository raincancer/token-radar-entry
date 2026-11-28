// Token Radar: pre-token protocols ranked by implied value
// Entry point for the make.fun token-radar-01 bounty.
// Reads the sealed snapshot, builds the ranked board, writes the dashboard dataset and the dossier.

import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { parseSnapshot, buildRadar, dataScript, boardIssue, Snapshot } from './lib/model.ts';
import { buildDossier } from './vendor/makefun-board.ts';

let INPUT = '/input/snapshot.json';
for (let i = 2; i < process.argv.length; i++) {
  const arg = process.argv[i];
  if (arg === '--input' && i + 1 < process.argv.length) { INPUT = process.argv[i + 1]; break; }
  if (arg.startsWith('--input=')) { INPUT = arg.slice(8); break; }
}
const OUTPUT = join(process.cwd(), 'out');

if (!existsSync(INPUT)) {
  console.error(`Snapshot not found: ${INPUT}`);
  process.exit(1);
}

mkdirSync(join(OUTPUT, 'dashboard'), { recursive: true });
mkdirSync(join(OUTPUT, 'screenshots'), { recursive: true });

const raw = readFileSync(INPUT, 'utf-8');
const snapshot: Snapshot = parseSnapshot(raw);

const { board, radar } = buildRadar(snapshot);

const issue = boardIssue(board, snapshot);
if (issue !== null) {
  console.error(`Board rejected: ${issue}`);
  process.exit(1);
}

writeFileSync(join(OUTPUT, 'board.json'), JSON.stringify(board, null, 2));
writeFileSync(join(OUTPUT, 'data.js'), dataScript(radar));

// Copy dashboard source files to output/dashboard/
const dashboardSrc = join(process.cwd(), 'dashboard');
const dashboardDst = join(OUTPUT, 'dashboard');
for (const file of ['index.html', 'app.css', 'app.js']) {
  writeFileSync(join(dashboardDst, file), readFileSync(join(dashboardSrc, file), 'utf-8'));
}

// Copy screenshots to output/screenshots/
const shotsSrc = join(process.cwd(), 'screenshots');
const shotsDst = join(OUTPUT, 'screenshots');
if (existsSync(shotsSrc)) {
  const shotFiles = require('node:fs').readdirSync(shotsSrc);
  for (const file of shotFiles) {
    writeFileSync(join(shotsDst, file), readFileSync(join(shotsSrc, file)));
  }
}

// Build the dossier.json the scorer will compare byte-for-byte.
const dossierBytes = buildDossier(OUTPUT, { text_max_bytes: 65536 });
writeFileSync(join(OUTPUT, 'dossier.json'), Buffer.from(dossierBytes).toString('utf-8'));

console.log('Token Radar entry built successfully.');
console.log(`  Board: ${board.length} pre-token rows`);
console.log(`  Early rows below floor: ${radar.early_size}`);
console.log(`  Live-token set aside: ${radar.live_size}`);
console.log(`  Output: ${OUTPUT}`);