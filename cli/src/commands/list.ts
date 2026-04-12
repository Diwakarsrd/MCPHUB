import { Command } from 'commander';
import chalk from 'chalk';
import { readConfig, getConfigPath } from '../utils/config';

export function listCommand(program: Command): void {
  program
    .command('list')
    .alias('ls')
    .description('List all installed MCP servers')
    .option('--json', 'Output as JSON')
    .action(async (opts) => {
      try {
        const config = await readConfig();
        const installed = Object.entries(config.mcpServers);

        if (opts.json) {
          console.log(JSON.stringify(config.mcpServers, null, 2));
          return;
        }

        if (installed.length === 0) {
          console.log(chalk.dim('\n  No MCP servers installed yet.'));
          console.log(`  Run ${chalk.bold('mcphub search')} to discover servers.\n`);
          return;
        }

        console.log(`\n  ${chalk.bold('Installed servers')} ${chalk.dim(`(${installed.length})`)}\n`);
        for (const [name, cfg] of installed) {
          console.log(`  ${chalk.bold(name)}`);
          console.log(`  ${chalk.dim('command')}   ${cfg.command} ${cfg.args.join(' ')}`);
          if (cfg.env && Object.keys(cfg.env).length > 0) {
            console.log(`  ${chalk.dim('env')}       ${Object.keys(cfg.env).join(', ')}`);
          }
          console.log();
        }
        console.log(chalk.dim(`  Config: ${getConfigPath()}\n`));
      } catch (err: unknown) {
        console.error(chalk.red((err as Error).message));
        process.exit(1);
      }
    });
}
