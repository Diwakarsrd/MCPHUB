# MCPHub Launch Playbook

A step-by-step guide to going from zero to acquisition-ready in one week.

---

## Day 1 — Ship

### Morning: Push to GitHub

```bash
git init
git add .
git commit -m "feat: initial release — MCPHub v1.0"
git remote add origin https://github.com/Diwakarsrd/MCPHUB.git
git branch -M main
git push -u origin main
```

**GitHub repo settings to configure:**
- Description: `The open registry for MCP servers — discover, install, and publish in one command`
- Website: `https://Diwakarsrd.github.io/MCPHUB/website/` (or your Vercel URL)
- Topics: `mcp`, `model-context-protocol`, `claude`, `ai-agents`, `registry`, `npm`, `cli`, `open-source`
- Enable Issues, Discussions, Projects
- Pin the repo to your profile

### Afternoon: Deploy the website

```bash
# Deploy to Vercel in 30 seconds
npx vercel website/
# Set custom domain to https://Diwakarsrd.github.io/MCPHUB/website/ (or add a custom domain)
```

Or push `website/index.html` to GitHub Pages:

```bash
# In GitHub repo settings → Pages → Deploy from branch → main → /website
```

### Evening: Publish the CLI to npm

```bash
cd cli
npm login
npm publish --access public
```

Verify: `npx mcphub --help`

---

## Day 2 — Seed the community

### Post on Hacker News

Title options (test both):
- `MCPHub – npm for MCP servers, open source`
- `Show HN: MCPHub – discover and install MCP servers in one command`

**HN post body:**
```
MCP (Model Context Protocol) is Anthropic's open standard for connecting AI
agents to external tools. The ecosystem is growing fast but there's no central
registry — servers are scattered across GitHub with no standard install story.

MCPHub fixes that. It's a community-maintained JSON registry + CLI that works
like npm for MCP servers.

  $ npm install -g mcphub
  $ mcphub search postgres
  $ mcphub install postgres

The registry is a single servers.json file that anyone can PR into. The CLI
writes directly to claude_desktop_config.json. Zero lock-in.

18 servers today. Looking for contributors to add more.

https://github.com/Diwakarsrd/MCPHUB
```

**Target time:** 8–9am ET on a Tuesday or Wednesday. HN traffic peaks at 9am ET.

### Post on X / Twitter

```
Introducing MCPHub — the npm for MCP servers.

  npx mcphub install postgres
  npx mcphub install github
  npx mcphub search "vector search"

One command to connect Claude to any tool, database, or API.
Open source. Community registry. Zero lock-in.

github.com/YOUR_HANDLE/mcphub

#MCP #Claude #AI #OpenSource
```

Tag: @AnthropicAI, @darioamodei, relevant AI developer accounts.

### Post on Reddit

- r/LocalLLaMA — "MCPHub: npm-style registry for MCP servers"
- r/ClaudeAI — "I built an open registry to install MCP servers in one command"
- r/programming — "Show HN crosspost"

---

## Day 3 — Developer outreach

### Email / DM authors of popular MCP servers

Find them on GitHub. Short message:

> Hi [name], I built MCPHub — an open registry for MCP servers (like npm but for MCP). I'd love to add [their server] to the registry. It would get you more visibility and installs. Takes 5 minutes to add — happy to do the PR myself if you share the details. https://github.com/YOUR_HANDLE/mcphub

Target 20 outreaches. Even 5 responses = more servers = more stars.

### Post in AI developer Discord servers

- Anthropic Discord
- LangChain Discord  
- AI Engineer Discord
- EleutherAI Discord

Message template:
> Just launched MCPHub — open registry for MCP servers. Like npm for MCP. One command to install any server into Claude Desktop. 18 servers today, looking for contributors. https://github.com/YOUR_HANDLE/mcphub

---

## Day 4–5 — Content

### Write a dev.to / Hashnode post

Title: **"I built the missing piece of the MCP ecosystem"**

Structure:
1. What is MCP and why it matters (2 paragraphs)
2. The problem: no registry, scattered servers, no standard install
3. What MCPHub does (show the CLI demo)
4. How the community registry works (PR model)
5. What's next
6. Call to action: star, submit a server

### Record a 90-second demo video

Show:
1. `mcphub search postgres` — results table
2. `mcphub install postgres` — writes to config
3. Open Claude Desktop — postgres tools available
4. Ask Claude to query the database — it works

Post to YouTube, X, LinkedIn. Short-form cut for TikTok/Reels.

---

## Day 6–7 — Acquisition positioning

### Who would acquire MCPHub?

| Acquirer | Why | Signal |
|---|---|---|
| **Anthropic** | They built MCP. A canonical registry is infrastructure they want to own. | They acquired Heuristic Minds, Console |
| **Cloudflare** | They want to be the infra layer for AI agents | MCP Workers integration |
| **Vercel** | Developer tools + AI infra fits their roadmap | v0, AI SDK |
| **GitHub / Microsoft** | Natural extension of the package registry business | npm acquisition playbook |
| **JetBrains** | IDE + AI tooling convergence | MCP in all IDEs |

### Inbound signals to watch for

- Stars from Anthropic/Cloudflare/Vercel employees
- Issues or PRs from those companies
- Direct messages on X or LinkedIn

### When to reach out

Once you have **5k+ stars**, reach out directly. Email format:

> Subject: MCPHub — open registry for MCP, 5k stars in N days
>
> Hi [name],
>
> I built MCPHub, the open registry for MCP servers. It's grown to 5k stars in N days, with [X] servers and [Y] installs per day. The community is adding new servers every day.
>
> MCPHub is the missing infrastructure layer for the MCP ecosystem — a single source of truth for discovery and installation that I think belongs in [company name]'s stack.
>
> I'd love to talk. Are you the right person, or can you point me to who handles developer tools / AI infrastructure?
>
> [Your name]
> https://github.com/YOUR_HANDLE/mcphub

### YC / accelerators

Even without acquisition intent, apply to YC with MCPHub. The application deadline for next batch is soon. A viral OSS project with strong growth metrics is exactly what they fund.

---

## Metrics to track

| Metric | Day 1 | Day 7 goal |
|---|---|---|
| GitHub stars | 0 | 2,000+ |
| npm installs | 0 | 500+/day |
| Registry servers | 18 | 50+ |
| Contributors | 1 | 20+ |
| HN points | — | Top 10 |

---

## The one thing that matters most

**Ship fast, respond to every issue and PR within 2 hours on launch day.**

The GitHub algorithm surfaces repos with rapid activity. Every star, fork, and PR in the first 48 hours compounds. Be present, be grateful, merge contributions fast.

Good luck.
