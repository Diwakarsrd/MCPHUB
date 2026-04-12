import { Command } from 'commander';
import chalk from 'chalk';
import ora from 'ora';
import { fetchRegistry, findServer, formatStars, formatInstalls } from '../utils/registry';
import { readConfig } from '../utils/config';

export function infoCommand(program: Command): void {
  program
    .command('info <n>')
    .description('Show detailed info about an MCP server')
    .option('--json', 'Output as JSON')
    .action(async (name: string, opts) => {
      const spinner = ora(`Fetching info for "${name}"…`).start();
      try {
        const [registry, config] = await Promise.all([fetchRegistry(), readConfig()]);
        const server = findServer(registry, name);
        if (!server) {
          spinner.fail(chalk.red(`Server "${name}" not found.`));
          process.exit(1);
        }
        spinner.stop();

        if (opts.json) {
          console.log(JSON.stringify(server, null, 2));
          return;
        }

        const installed = name in config.mcpServers;
        const badges: string[] = [];
        if (server.official) badges.push(chalk.bgBlack.white(' official '));
        if (server.verified) badges.push(chalk.dim(' verified '));
        if (installed) badges.push(chalk.bgGreen.black(' installed '));

        console.log(`
  ${chalk.bold(server.name)} ${badges.join(' ')}
  ${chalk.dim(server.description)}

  ${chalk.dim('Category')}    ${server.category}
  ${chalk.dim('Author')}      ${server.author}
  ${chalk.dim('License')}     ${server.license}
  ${chalk.dim('Stars')}       ${chalk.green(formatStars(server.stars))}
  ${chalk.dim('Installs')}    ${formatInstalls(server.installsPerDay)}
  ${chalk.dim('Homepage')}    ${chalk.blue.underline(server.homepage)}
  ${chalk.dim('Added')}       ${server.addedAt}
  ${chalk.dim('Tags')}        ${server.tags.join(', ')}

  ${chalk.bold('Install')}
  ${chalk.dim('$')} ${server.install}

  ${chalk.bold(`Tools (${server.tools.length})`)}
${server.tools.map(t => `  ${chalk.green(t.name.padEnd(24))} ${chalk.dim(t.description)}`).join('\n')}
`);

        if (!installed) {
          console.log(`  ${chalk.dim('To install:')} ${chalk.bold('mcphub install ' + server.name)}\n`);
        }
      } catch (err: unknown) {
        spinner.fail(chalk.red((err as Error).message));
        process.exit(1);
      }
    });
}
