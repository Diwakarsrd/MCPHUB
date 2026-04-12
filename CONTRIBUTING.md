# Contributing to MCPHub

Thank you for helping build the open registry for MCP servers. There are three ways to contribute: **adding a server**, **improving the CLI**, and **improving the website**.

---

## Adding a server to the registry

This is the most common contribution. All you need to do is add one JSON object to [`registry/servers.json`](registry/servers.json).

### Requirements

Before submitting, your server must:

- Be publicly accessible (published to npm, or a public GitHub repo with clear install instructions)
- Have a working install command that others can run
- Have at least one documented tool
- Not duplicate an existing entry (check the registry first)
- Have an open source license

### Steps

1. **Fork** this repository
2. **Clone** your fork
3. **Edit** `registry/servers.json` — add your server to the `servers` array
4. **Validate** your entry: `node scripts/validate.js`
5. **Open a pull request** with title format: `feat(registry): add <server-name>`

### Entry format

```json
{
  "name": "my-server",
  "author": "your-github-handle",
  "description": "One or two sentences describing what this server does and who it is for.",
  "category": "Dev Tools",
  "tags": ["tag1", "tag2", "tag3"],
  "install": "npx my-mcp-server",
  "package": "my-mcp-server",
  "homepage": "https://github.com/you/my-mcp-server",
  "license": "MIT",
  "official": false,
  "verified": false,
  "tools": [
    {
      "name": "tool_name",
      "description": "One sentence: what this tool does and what it returns."
    }
  ]
}
```

**Field rules:**

| Field | Rule |
|---|---|
| `name` | Lowercase, hyphens only. Must be unique. |
| `author` | Your GitHub handle. |
| `description` | 20–300 chars. Be specific and accurate. |
| `category` | Must be one of the [approved categories](#categories). |
| `tags` | 1–10 tags. Lowercase, hyphens only. |
| `install` | The exact command. Must be runnable without prior setup (except API keys). |
| `tools` | Minimum 1. Tool names must be `snake_case`. |
| `official` | Only `true` if you work for the company that owns the service. |
| `verified` | Leave as `false` — maintainers set this after review. |

### Categories

```
AI/ML | APIs | Automation | Cloud | Comms | Databases | Dev Tools
Finance | Payments | Productivity | Research | Search | Security | Storage
```

If your server doesn't fit any category, open an issue to propose a new one.

---

## Review process

Pull requests are reviewed by maintainers within **48 hours**. We check:

- Does the install command actually work?
- Is the description accurate and useful?
- Are the tool descriptions clear?
- Is the server actively maintained?

Servers that pass review get the `verified: true` flag set by maintainers.

---

## Contributing to the CLI

The CLI lives in [`cli/`](cli/). It's a TypeScript project.

### Setup

```bash
cd cli
npm install
npm run build
npm run dev -- search postgres  # test a command
```

### Running tests

```bash
npm test
```

### Pull request guidelines

- One feature or fix per PR
- Include tests for any new commands
- Follow the existing code style (ESLint enforced)
- Update the relevant command's `--help` text

---

## Contributing to the website

The website is a single-file HTML/CSS/JS app in [`website/index.html`](website/index.html). It intentionally has no build step so contributors can edit it without any setup.

To preview:

```bash
open website/index.html
# or
npx serve website
```

---

## Code of Conduct

Be kind, be constructive, be helpful. We follow the [Contributor Covenant](https://www.contributor-covenant.org/).

---

## License

By contributing, you agree that your contributions will be licensed under the MIT License.
