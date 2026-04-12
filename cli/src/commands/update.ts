import { Command } from 'commander';
import chalk from 'chalk';
import ora from 'ora';
import { fetchRegistry } from '../utils/registry';
import { readConfig, writeConfig, parseInstallCommand } from '../utils/config';

export function updateCommand(program: Command): void {
  program
    .command('update [n]')
    .description('Update installed server(s) to the latest install command from the registry')
    .option('--dry-run', 'Preview without writing')
    .action(async (name: string | undefined, opts) => {
      const spinner = ora('Checking for updates…').start();
      try {
        const [registry, config] = await Promise.all([fetchRegistry(), readConfig()]);
        const installed = Object.keys(config.mcpServers);
        const toUpdate = name ? [name] : installed;
        const updated: string[] = [];

        for (const n of toUpdate) {
          const server = registry.servers.find(s => s.name === n);
          if (!server) continue;
          const newCfg = parseInstallCommand(server.install);
          const current = config.mcpServers[n];
          const changed = JSON.stringify(current) !== JSON.stringify(newCfg);
          if (changed) {
            if (!opts.dryRun) config.mcpServers[n] = newCfg;
            updated.push(n);
          }
        }

        if (!opts.dryRun && updated.length > 0) await writeConfig(config);

        spinner.stop();

        if (updated.length === 0) {
          console.log(chalk.green('\n  All servers are up to date.\n'));
        } else {
          const verb = opts.dryRun ? 'Would update' : 'Updated';
          console.log(`\n  ${verb} ${updated.length} server(s):\n`);
          updated.forEach(n => console.log(`  ${chalk.green('++')} ${n}`));
          if (!opts.dryRun) {
            console.log(chalk.dim('\n  Restart Claude Desktop to apply changes.\n'));
          }
        }
      } catch (err: unknown) {
        spinner.fail(chalk.red((err as Error).message));
        process.exit(1);
      }
    });
}
