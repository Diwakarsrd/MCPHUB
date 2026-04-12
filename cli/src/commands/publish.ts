import { Command } from 'commander';
import chalk from 'chalk';

export function publishCommand(program: Command): void {
  program
    .command('publish')
    .description('Publish your MCP server to the MCPHub registry')
    .action(() => {
      console.log(`
  ${chalk.bold('Publish your MCP server to MCPHub')}

  To list your server in the registry:

  ${chalk.bold('1.')} Fork ${chalk.blue.underline('https://github.com/Diwakarsrd/MCPHUB')}

  ${chalk.bold('2.')} Add your server entry to ${chalk.bold('registry/servers.json')}:

  ${chalk.dim('{')}
    ${chalk.dim('"name":')}        ${chalk.green('"my-server"')},
    ${chalk.dim('"author":')}      ${chalk.green('"your-github-handle"')},
    ${chalk.dim('"description":')} ${chalk.green('"What your server does."')},
    ${chalk.dim('"category":')}    ${chalk.green('"Dev Tools"')},
    ${chalk.dim('"tags":')}        ${chalk.green('["tag1", "tag2"]')},
    ${chalk.dim('"install":')}     ${chalk.green('"npx my-mcp-server"')},
    ${chalk.dim('"homepage":')}    ${chalk.green('"https://github.com/you/my-mcp-server"')},
    ${chalk.dim('"license":')}     ${chalk.green('"MIT"')},
    ${chalk.dim('"tools":')}       ${chalk.green('[{ "name": "tool", "description": "Does X." }]')}
  ${chalk.dim('}')}

  ${chalk.bold('3.')} Open a pull request — maintainers review within 48 hours.

  ${chalk.dim('Full guide: https://github.com/Diwakarsrd/MCPHUB/blob/main/CONTRIBUTING.md')}
  ${chalk.dim('Schema:     https://github.com/Diwakarsrd/MCPHUB/blob/main/registry/schema.json')}
`);
    });
}
