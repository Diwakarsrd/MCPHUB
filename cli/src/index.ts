#!/usr/bin/env node
import { Command } from 'commander';
import chalk from 'chalk';
import { searchCommand } from './commands/search';
import { installCommand } from './commands/install';
import { removeCommand } from './commands/remove';
import { listCommand } from './commands/list';
import { infoCommand } from './commands/info';
import { updateCommand } from './commands/update';
import { publishCommand } from './commands/publish';

const program = new Command();

program
  .name('mcphub')
  .description('The CLI for MCPHub — discover, install, and publish MCP servers')
  .version('1.0.0', '-v, --version');

program.addHelpText('before', `
${chalk.bold('MCPHub')} ${chalk.dim('— The open registry for MCP servers')}
${chalk.dim('https://Diwakarsrd.github.io/MCPHUB/website/')}
`);

searchCommand(program);
installCommand(program);
removeCommand(program);
listCommand(program);
infoCommand(program);
updateCommand(program);
publishCommand(program);

program
  .command('*')
  .action(() => {
    console.error(chalk.red('Unknown command. Run mcphub --help for usage.'));
    process.exit(1);
  });

program.parse(process.argv);

if (!process.argv.slice(2).length) {
  program.outputHelp();
}
