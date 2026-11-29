// gen-dashboard.mjs - Generate dashboard files without building dossier
// Usage: node --experimental-strip-types ./scripts/gen-dashboard.mjs <snapshot.json>

import { readFileSync, writeFileSync, mkdirSync, existsSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseSnapshot, buildRadar, dataScript, boardIssue } from '../lib/model.ts';

const __dirname = dirname(fileURLToPath(import.meta.url));

const INPUT = process.argv[2] || 'kit/input/snapshot.json';
const OUTPUT = 'out';

if (!existsSync(INPUT)) {
  console.error('Snapshot not found: ' + INPUT);
  process.exit(1);
}

mkdirSync(join(OUTPUT, 'dashboard'), { recursive: true });
mkdirSync(join(OUTPUT, 'screenshots'), { recursive: true });

const raw = readFileSync(INPUT, 'utf-8');
const snapshot = parseSnapshot(raw);
const { board, radar } = buildRadar(snapshot);
const issue = boardIssue(board, snapshot);
if (issue !== null) {
  console.error('Board rejected: ' + issue);
  process.exit(1);
}

writeFileSync(join(OUTPUT, 'board.json'), JSON.stringify(board, null, 2));
writeFileSync(join(OUTPUT, 'data.js'), dataScript(radar));

const dashboardSrc = join(__dirname, '..', 'dashboard');
const dashboardDst = join(OUTPUT, 'dashboard');
for (const file of ['index.html', 'app.css', 'app.js']) {
  const srcPath = join(dashboardSrc, file);
  if (existsSync(srcPath)) {
    writeFileSync(join(dashboardDst, file), readFileSync(srcPath, 'utf-8'));
  }
}

console.log('Dashboard files written to ' + OUTPUT);