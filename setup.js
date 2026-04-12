#!/usr/bin/env node
/**
 * MCPHub setup script
 * Run this once before pushing to GitHub:
 *   node setup.js
 */

const fs = require('fs');
const path = require('path');
const readline = require('readline');

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const ask = (q) => new Promise(res => rl.question(q, res));

const FILES_TO_UPDATE = [
  'README.md',
  'CONTRIBUTING.md',
  'LAUNCH.md',
  'HOSTING.md',
  'website/index.html',
  'cli/README.md',
  'cli/src/commands/search.ts',
  'cli/src/commands/publish.ts',
  'cli/src/index.ts',
  '.github/workflows/ci.yml',
  '.github/workflows/publish.yml',
  '.github/PULL_REQUEST_TEMPLATE.md',
  '.github/ISSUE_TEMPLATE/config.yml',
];

async function main() {
  console.log('\n  MCPHub setup\n  ─────────────\n');
  console.log('  This script replaces all placeholder values with your real details.\n');

  const username = await ask('  Your GitHub username: ');
  const reponame = await ask('  Repo name (press Enter for "mcphub"): ') || 'mcphub';

  if (!username.trim()) {
    console.error('\n  Error: GitHub username is required.\n');
    process.exit(1);
  }

  const u = username.trim().toLowerCase();
  const r = reponame.trim().toLowerCase();

  console.log(`\n  Replacing Diwakarsrd → ${u} in ${FILES_TO_UPDATE.length} files...\n`);

  let changed = 0;
  for (const rel of FILES_TO_UPDATE) {
    const p = path.join(__dirname, rel);
    if (!fs.existsSync(p)) continue;
    const before = fs.readFileSync(p, 'utf-8');
    const after = before
      .replace(/Diwakarsrd/g, u)
      .replace(/MCPHUB/g, r)
      .replace(/mcphub\/mcphub/g, `${u}/${r}`);
    if (before !== after) {
      fs.writeFileSync(p, after, 'utf-8');
      console.log(`  ✓ ${rel}`);
      changed++;
    }
  }

  // Update cli/package.json homepage
  const pkgPath = path.join(__dirname, 'cli/package.json');
  if (fs.existsSync(pkgPath)) {
    const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf-8'));
    pkg.homepage = `https://github.com/${u}/${r}`;
    pkg.repository = { type: 'git', url: `https://github.com/${u}/${r}.git`, directory: 'cli' };
    pkg.bugs = `https://github.com/${u}/${r}/issues`;
    fs.writeFileSync(pkgPath, JSON.stringify(pkg, null, 2) + '\n', 'utf-8');
    console.log('  ✓ cli/package.json');
    changed++;
  }

  // Validate registry
  console.log('\n  Validating registry...');
  try {
    require('./scripts/validate.js');
  } catch(e) {
    // validate.js calls process.exit — that's fine
  }

  console.log(`\n  Done. ${changed} files updated.\n`);
  console.log('  Next steps:\n');
  console.log(`  1. Create repo on GitHub: https://github.com/new`);
  console.log(`     Name: ${r}  |  Public  |  No README\n`);
  console.log('  2. Push:\n');
  console.log(`     git init`);
  console.log(`     git add .`);
  console.log('     git commit -m "feat: MCPHub v1.0 — open registry for MCP servers"');
  console.log(`     git remote add origin https://github.com/${u}/${r}.git`);
  console.log(`     git branch -M main`);
  console.log(`     git push -u origin main\n`);
  console.log('  3. Enable GitHub Pages:');
  console.log(`     Repo Settings → Pages → Deploy from branch → main → /website\n`);
  console.log(`  4. Your site: https://${u}.github.io/${r}/website/\n`);

  rl.close();
}

main().catch(e => { console.error(e); process.exit(1); });
