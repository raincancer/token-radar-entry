// Token Radar: pre-token protocols ranked by implied value
// Entry point for the make.fun token-radar-01 bounty.
// Reads the sealed snapshot, builds the ranked board, writes the dashboard dataset and the dossier.

import { readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseSnapshot, buildRadar, dataScript, boardIssue } from './lib/model.ts';
import type { Snapshot } from './lib/model.ts';
import { buildDossier } from './vendor/makefun-board.ts';

const __dirname = dirname(fileURLToPath(import.meta.url));

/** Get CLI arg value (--name value or --name=value) with fallback. */
function arg(name: string, fallback: string): string {
  const at = process.argv.indexOf(`--${name}`);
  if (at >= 0 && at + 1 < process.argv.length) return process.argv[at + 1]!;
  const withEquals = process.argv.find((a) => a.startsWith(`--${name}=`));
  return withEquals === undefined ? fallback : withEquals.slice(name.length + 3);
}

const inputArg = arg('input', '/input');
const INPUT = inputArg.endsWith('.json') ? inputArg : join(inputArg, 'snapshot.json');

const OUTPUT = arg('output', process.env.MAKEFUN_OUTPUT_DIR ?? '/output');

if (!existsSync(INPUT)) {
  console.error(`Snapshot not found: ${INPUT}`);
  process.exit(1);
}

// Ensure output directories exist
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

// Copy dashboard source files to output/dashboard/ (read from repo, write to OUTPUT)
const dashboardSrc = join(__dirname, 'dashboard');
const dashboardDst = join(OUTPUT, 'dashboard');
for (const file of ['index.html', 'app.css', 'app.js']) {
  const srcPath = join(dashboardSrc, file);
  if (existsSync(srcPath)) {
    writeFileSync(join(dashboardDst, file), readFileSync(srcPath, 'utf-8'));
  }
}

// Copy screenshots to output/screenshots/ (optional, only if source exists)
const shotsSrc = join(__dirname, 'screenshots');
const shotsDst = join(OUTPUT, 'screenshots');
if (existsSync(shotsSrc)) {
  const shotFiles = readdirSync(shotsSrc);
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