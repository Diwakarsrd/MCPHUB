import { Command } from 'commander';
import chalk from 'chalk';
import ora from 'ora';
import { readConfig, writeConfig, getConfigPath } from '../utils/config';

export function removeCommand(program: Command): void {
  program
    .command('remove <n>')
    .alias('rm')
    .description('Remove an installed MCP server')
    .option('--dry-run', 'Preview without writing')
    .action(async (name: string, opts) => {
      const spinner = ora('Reading config…').start();
      try {
        const config = await readConfig();
        if (!(name in config.mcpServers)) {
          spinner.fail(chalk.yellow(`"${name}" is not installed.`));
          return;
        }
        if (opts.dryRun) {
          spinner.stop();
          console.log(chalk.bold(`\n  Dry run: would remove "${name}" from ${getConfigPath()}\n`));
          return;
        }
        delete config.mcpServers[name];
        await writeConfig(config);
        spinner.succeed(chalk.green(`Removed "${name}" from Claude Desktop config.`));
        console.log(chalk.dim('\n  Restart Claude Desktop to apply changes.\n'));
      } catch (err: unknown) {
        spinner.fail(chalk.red((err as Error).message));
        process.exit(1);
      }
    });
}
