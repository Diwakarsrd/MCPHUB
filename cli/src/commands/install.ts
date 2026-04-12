import { Command } from 'commander';
import chalk from 'chalk';
import ora from 'ora';
import { fetchRegistry, findServer } from '../utils/registry';
import { readConfig, writeConfig, parseInstallCommand, isInstalled, getConfigPath } from '../utils/config';

export function installCommand(program: Command): void {
  program
    .command('install <name>')
    .alias('i')
    .description('Install an MCP server into your Claude Desktop config')
    .option('--config <path>', 'Path to claude_desktop_config.json')
    .option('--registry <url>', 'Use a custom registry URL')
    .option('--dry-run', 'Preview changes without writing')
    .action(async (name: string, opts) => {
      const spinner = ora(`Looking up "${name}"…`).start();

      try {
        const registry = await fetchRegistry(opts.registry);
        const server = findServer(registry, name);

        if (!server) {
          spinner.fail(chalk.red(`Server "${name}" not found in the registry.`));
          console.log(chalk.dim(`\n  Run ${chalk.bold('mcphub search ' + name)} to find similar servers.\n`));
          process.exit(1);
        }

        spinner.text = 'Reading Claude Desktop config…';
        const config = await readConfig();

        if (isInstalled(config, server.name)) {
          spinner.warn(chalk.yellow(`"${server.name}" is already installed.`));
          console.log(chalk.dim(`  To remove it first: ${chalk.bold('mcphub remove ' + server.name)}\n`));
          return;
        }

        const mcpConfig = parseInstallCommand(server.install);

        if (opts.dryRun) {
          spinner.stop();
          console.log(chalk.bold('\n  Dry run — no changes written.\n'));
          console.log('  Would add to', chalk.dim(getConfigPath()));
          console.log(chalk.dim('  ' + JSON.stringify({ [server.name]: mcpConfig }, null, 4).replace(/\n/g, '\n  ')));
          return;
        }

        config.mcpServers[server.name] = mcpConfig;
        await writeConfig(config);

        spinner.succeed(chalk.green(`Installed "${chalk.bold(server.name)}" successfully.`));

        console.log(`
  ${chalk.dim('Name')}        ${server.name}
  ${chalk.dim('Category')}    ${server.category}
  ${chalk.dim('Author')}      ${server.author}
  ${chalk.dim('Command')}     ${server.install}
  ${chalk.dim('Config')}      ${getConfigPath()}

  ${chalk.bold(server.tools.length + ' tools available:')} ${server.tools.map(t => t.name).join(', ')}

  ${chalk.dim('Restart Claude Desktop to activate the server.')}
  ${chalk.dim('Docs: ' + server.homepage)}
`);
      } catch (err: unknown) {
        spinner.fail(chalk.red((err as Error).message));
        process.exit(1);
      }
    });
}
