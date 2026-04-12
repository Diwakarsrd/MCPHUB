#!/usr/bin/env node
/**
 * Validates registry/servers.json against registry/schema.json
 * Run: node scripts/validate.js
 */

const fs = require('fs');
const path = require('path');

const registryPath = path.join(__dirname, '..', 'registry', 'servers.json');
const registry = JSON.parse(fs.readFileSync(registryPath, 'utf-8'));

let errors = 0;

function fail(msg) {
  console.error('  FAIL  ' + msg);
  errors++;
}

function pass(msg) {
  console.log('  pass  ' + msg);
}

console.log('\nValidating registry/servers.json...\n');

// Check top level
if (!Array.isArray(registry.servers)) {
  fail('registry.servers must be an array');
  process.exit(1);
}

const names = new Set();
const VALID_CATS = new Set([
  'AI/ML','APIs','Automation','Cloud','Comms','Databases',
  'Dev Tools','Finance','Payments','Productivity','Research',
  'Search','Security','Storage'
]);

for (const s of registry.servers) {
  const prefix = `[${s.name ?? '?'}]`;

  // name
  if (!s.name || !/^[a-z0-9-]+$/.test(s.name)) {
    fail(`${prefix} name must be lowercase with hyphens only`);
  } else if (names.has(s.name)) {
    fail(`${prefix} duplicate name`);
  } else {
    names.add(s.name);
  }

  // author
  if (!s.author || typeof s.author !== 'string') fail(`${prefix} missing author`);

  // description
  if (!s.description || s.description.length < 20) fail(`${prefix} description too short (min 20 chars)`);
  if (s.description && s.description.length > 300) fail(`${prefix} description too long (max 300 chars)`);

  // category
  if (!VALID_CATS.has(s.category)) fail(`${prefix} invalid category: "${s.category}"`);

  // tags
  if (!Array.isArray(s.tags) || s.tags.length === 0) fail(`${prefix} tags must be a non-empty array`);
  if (s.tags && s.tags.some(t => !/^[a-z0-9-]+$/.test(t))) fail(`${prefix} tags must be lowercase with hyphens only`);

  // install
  if (!s.install || typeof s.install !== 'string') fail(`${prefix} missing install command`);

  // homepage
  if (!s.homepage || !s.homepage.startsWith('http')) fail(`${prefix} homepage must be a valid URL`);

  // license
  if (!s.license) fail(`${prefix} missing license`);

  // tools
  if (!Array.isArray(s.tools) || s.tools.length === 0) {
    fail(`${prefix} tools must be a non-empty array`);
  } else {
    for (const t of s.tools) {
      if (!t.name || !/^[a-z_]+$/.test(t.name)) fail(`${prefix} tool name must be snake_case: "${t.name}"`);
      if (!t.description) fail(`${prefix} tool "${t.name}" missing description`);
    }
  }
}

console.log(`\nTotal servers: ${registry.servers.length}`);
if (errors > 0) {
  console.error(`\n${errors} error(s) found. Fix them before opening a PR.\n`);
  process.exit(1);
} else {
  console.log('\nAll checks passed.\n');
}
