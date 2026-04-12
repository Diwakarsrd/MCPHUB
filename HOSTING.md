# Hosting & GitHub Push Guide

Everything you need to go from these files to a live GitHub repo with a hosted website.

---

## Step 1 — Replace Diwakarsrd

Before pushing, replace every occurrence of `Diwakarsrd` with your real GitHub username.

Run this (Mac/Linux):
```bash
YOUR_NAME="your-actual-github-username"
grep -rl "Diwakarsrd" . | xargs sed -i "s/Diwakarsrd/$YOUR_NAME/g"
```

Or on Windows (PowerShell):
```powershell
$name = "your-actual-github-username"
Get-ChildItem -Recurse -Include *.md,*.html,*.ts,*.json,*.yml | ForEach-Object {
  (Get-Content $_.FullName) -replace 'Diwakarsrd', $name | Set-Content $_.FullName
}
```

---

## Step 2 — Create the GitHub repo

1. Go to https://github.com/new
2. Repository name: `mcphub`
3. Description: `The open registry for MCP servers — discover and install in one command`
4. Set to **Public**
5. Do NOT initialize with README (you already have one)
6. Click **Create repository**

---

## Step 3 — Push the code

```bash
cd /path/to/mcphub

git init
git add .
git commit -m "feat: initial release — MCPHub v1.0

The open community registry for MCP servers.
- 22 servers across 10 categories
- CLI: install, search, list, info, remove, update
- Website: full-featured registry browser with dark mode
- JSON schema + CI validation
- MIT license"

git branch -M main
git remote add origin https://github.com/Diwakarsrd/MCPHUB.git
git push -u origin main
```

---

## Step 4 — Configure the GitHub repo

After pushing, go to your repo on GitHub and set these:

**About (top right of repo page → gear icon):**
- Description: `The open registry for MCP servers — discover and install in one command`
- Website: `https://Diwakarsrd.github.io/MCPHUB/website/` (fill in after Step 5)
- Topics: `mcp` `model-context-protocol` `ai-agents` `registry` `cli` `open-source` `npm` `developer-tools`

**Settings → General:**
- Check: Issues ✓
- Check: Discussions ✓ (this becomes your community forum)

---

## Step 5 — Enable GitHub Pages (free website hosting)

1. Go to your repo → **Settings** → **Pages**
2. Under "Source", select **Deploy from a branch**
3. Branch: `main` / Folder: `/website`
4. Click **Save**
5. Wait ~2 minutes
6. Your site is live at: `https://Diwakarsrd.github.io/MCPHUB/website/`

Go back to Step 4 and add this URL to the repo's "Website" field.

---

## Step 6 — Publish the CLI to npm (optional but recommended)

```bash
# Make sure you have an npm account: https://www.npmjs.com/signup
npm login

cd cli
npm install        # install dependencies
npm run build      # compile TypeScript

# Test it locally first
node dist/index.js --help
node dist/index.js search postgres

# Publish
npm publish --access public
```

After publishing, anyone can run:
```bash
npx mcphub install postgres
```

---

## Step 7 — Add the npm secret to GitHub (for auto-publish)

The CI workflow auto-publishes to npm when you create a GitHub release.
To enable this:

1. Get your npm token: https://www.npmjs.com/settings/Diwakarsrd/tokens → Generate new token (Automation)
2. Go to GitHub repo → **Settings** → **Secrets and variables** → **Actions**
3. New repository secret:
   - Name: `NPM_TOKEN`
   - Value: paste your npm token
4. Done — every GitHub release now auto-publishes the CLI

---

## Step 8 — Create your first release

1. Go to your repo → **Releases** → **Draft a new release**
2. Tag: `v1.0.0`
3. Title: `v1.0.0 — Initial release`
4. Description:
```
The first release of MCPHub — the open community registry for MCP servers.

## What's included
- 22 servers across 10 categories
- CLI: `mcphub install`, `search`, `list`, `info`, `remove`, `update`
- Website: full registry browser with search, filter, dark mode
- JSON schema with CI validation on every PR

## Install
\```bash
npm install -g mcphub
\```

## Quick start
\```bash
mcphub search postgres
mcphub install postgres
mcphub install memory
\```
```
5. Click **Publish release**

This triggers the npm auto-publish workflow.

---

## Verify everything works

After completing all steps, test:

```bash
# Test website
open https://Diwakarsrd.github.io/MCPHUB/website/

# Test CLI from npm
npx mcphub@latest --help
npx mcphub@latest search postgres
npx mcphub@latest info memory

# Validate the registry
node scripts/validate.js
```

---

## File checklist before pushing

| File | What to check |
|---|---|
| `website/index.html` | All `Diwakarsrd` replaced |
| `README.md` | All `Diwakarsrd` replaced |
| `CONTRIBUTING.md` | All `Diwakarsrd` replaced |
| `LAUNCH.md` | All `Diwakarsrd` replaced |
| `registry/servers.json` | Valid JSON (run `node scripts/validate.js`) |
| `cli/package.json` | `"name": "mcphub"` — check npm for conflicts first |

---

## After launch — how to accept server submissions

When someone opens a PR to add a server:

1. Check the CI passes (registry validation runs automatically)
2. Verify the install command works: `npx <their-install-command>`
3. Check the homepage URL is accessible
4. Merge — the server is now in the registry

That's it. The website updates automatically (it reads the JSON from GitHub raw URL).
To update the CLI registry cache, the next `mcphub search` will fetch fresh data automatically.

---

## Custom domain (optional)

If you buy a domain (e.g. `mcphub.dev`):

1. Add a `CNAME` file in `website/` with just your domain: `mcphub.dev`
2. Go to GitHub Pages settings and add your custom domain
3. Update all URLs in the repo to use your domain
4. Enable "Enforce HTTPS"

Recommended registrars: Cloudflare Domains, Namecheap, Google Domains.
