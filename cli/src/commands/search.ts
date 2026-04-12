import { Command } from 'commander';
import chalk from 'chalk';
import Table from 'cli-table3';
import ora from 'ora';
import { fetchRegistry, searchServers, formatStars, formatInstalls } from '../utils/registry';

export function searchCommand(program: Command): void {
  program
    .command('search [query]')
    .alias('s')
    .description('Search the MCPHub registry')
    .option('-c, --category <cat>', 'Filter by category')
    .option('--official', 'Show official servers only')
    .option('--verified', 'Show verified servers only')
    .option('--json', 'Output as JSON')
    .action(async (query: string | undefined, opts) => {
      const spinner = ora('Fetching registry…').start();

      try {
        const registry = await fetchRegistry();
        spinner.stop();

        let results = query ? searchServers(registry, query) : registry.servers;

        if (opts.category) {
          results = results.filter(s => s.category.toLowerCase() === opts.category.toLowerCase());
        }
        if (opts.official) results = results.filter(s => s.official);
        if (opts.verified) results = results.filter(s => s.verified);

        if (results.length === 0) {
          console.log(chalk.yellow(`\n  No servers found${query ? ` for "${query}"` : ''}.`));
          console.log(chalk.dim('  Browse all servers at https://Diwakarsrd.github.io/MCPHUB/website/\n'));
          return;
        }

        if (opts.json) {
          console.log(JSON.stringify(results, null, 2));
          return;
        }

        const label = query ? `Results for "${chalk.bold(query)}"` : 'All servers';
        console.log(`\n  ${label} ${chalk.dim(`(${results.length})`)}\n`);

        const table = new Table({
          head: [
            chalk.dim('name'),
            chalk.dim('category'),
            chalk.dim('stars'),
            chalk.dim('installs'),
            chalk.dim('author'),
            chalk.dim(''),
          ],
          style: { head: [], border: ['dim'] },
          chars: {
            top: '', 'top-mid': '', 'top-left': '', 'top-right': '',
            bottom: '', 'bottom-mid': '', 'bottom-left': '', 'bottom-right': '',
            left: '  ', 'left-mid': '', mid: '', 'mid-mid': '',
            right: '', 'right-mid': '', middle: '  ',
          },
        });

        for (const s of results.slice(0, 20)) {
          const badges: string[] = [];
          if (s.official) badges.push(chalk.bgBlack.white(' official '));
          else if (s.verified) badges.push(chalk.dim(' verified '));
          table.push([
            chalk.bold(s.name),
            chalk.dim(s.category),
            chalk.green(formatStars(s.stars)),
            chalk.dim(formatInstalls(s.installsPerDay)),
            chalk.dim(s.author),
            badges.join(''),
          ]);
        }

        console.log(table.toString());

        if (results.length > 20) {
          console.log(chalk.dim(`\n  Showing 20 of ${results.length} results. Visit https://Diwakarsrd.github.io/MCPHUB/website/ for the full list.\n`));
        } else {
          console.log();
        }

        console.log(chalk.dim(`  Install any server: `) + chalk.bold('mcphub install <name>') + '\n');
      } catch (err: unknown) {
        spinner.fail(chalk.red((err as Error).message));
        process.exit(1);
      }
    });
}
