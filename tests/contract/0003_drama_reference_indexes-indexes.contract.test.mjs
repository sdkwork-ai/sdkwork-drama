#!/usr/bin/env node
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const baseline = readFileSync(path.join(ROOT, 'database/ddl/baseline/postgres/0001_drama_baseline.sql'), 'utf8');
const up = readFileSync(path.join(ROOT, 'database/migrations/postgres/0003_drama_reference_indexes.up.sql'), 'utf8');
const down = readFileSync(path.join(ROOT, 'database/migrations/postgres/0003_drama_reference_indexes.down.sql'), 'utf8');
const expected = ["idx_media_assets_episode_id"];
for (const name of expected) {
  assert.ok(name.length <= 63, `index name too long: ${name}`);
  assert.ok(baseline.includes(`CREATE INDEX IF NOT EXISTS ${name}`), `baseline missing ${name}`);
  assert.ok(up.includes(`CREATE INDEX CONCURRENTLY IF NOT EXISTS ${name}`), `up missing ${name}`);
  assert.ok(down.includes(`DROP INDEX CONCURRENTLY IF EXISTS ${name}`), `down missing ${name}`);
  assert.ok(
    baseline.includes(`ON drama_media_assets (episode_id)`),
    'baseline index must target the prefixed drama_media_assets table',
  );
  assert.ok(
    up.includes(`ON drama_media_assets (episode_id)`),
    'migration index must target the prefixed drama_media_assets table',
  );
  assert.ok(
    !/\bON\s+media_assets\b/.test(up),
    'migration index must not target the pre-prefix media_assets table',
  );
}
process.stdout.write('0003_drama_reference_indexes-indexes.contract.test.mjs passed (' + expected.length + ' indexes)\n');
