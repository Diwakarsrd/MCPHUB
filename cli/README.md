# mcphub CLI

The command-line interface for [MCPHub](https://Diwakarsrd.github.io/MCPHUB/website/) — discover, install, and manage MCP servers.

## Install

```bash
npm install -g mcphub
```

## Commands

### `mcphub search [query]`

Search the registry. Returns a table of matching servers.

```bash
mcphub search postgres
mcphub search "browser automation"
mcphub search --category "Dev Tools"
mcphub search --official
mcphub search --json        # machine-readable output
```

### `mcphub install <name>`

Install a server into your Claude Desktop config (`claude_desktop_config.json`).

```bash
mcphub install filesystem
mcphub install github
mcphub install postgres
mcphub install postgres --dry-run   # preview without writing
```

After installing, **restart Claude Desktop** to activate the server.

### `mcphub info <name>`

Show full details about a server: description, tools, install command, stats.

```bash
mcphub info stripe
mcphub info github --json
```

### `mcphub list`

List all currently installed MCP servers.

```bash
mcphub list
mcphub list --json
```

### `mcphub remove <name>`

Remove a server from your Claude Desktop config.

```bash
mcphub remove slack
```

### `mcphub update [name]`

Update installed servers to the latest install command from the registry.

```bash
mcphub update           # update all
mcphub update postgres  # update one
mcphub update --dry-run
```

### `mcphub publish`

Prints instructions for publishing your own server to the registry.

## Config file location

MCPHub reads and writes to the Claude Desktop config file:

| Platform | Path |
|---|---|
| macOS | `~/Library/Application Support/Claude/claude_desktop_config.json` |
| Windows | `%APPDATA%\Claude\claude_desktop_config.json` |
| Linux | `~/.config/Claude/claude_desktop_config.json` |

You can also use `--config <path>` to specify a custom path.

## Custom registry

Point the CLI to your own registry:

```bash
mcphub install myserver --registry https://my-company.com/mcp-registry.json
```

## License

MIT
