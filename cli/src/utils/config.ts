import * as fs from 'fs-extra';
import * as path from 'path';
import os from 'os';

export interface McpServerConfig {
  command: string;
  args: string[];
  env?: Record<string, string>;
}

export interface ClaudeConfig {
  mcpServers: Record<string, McpServerConfig>;
  [key: string]: unknown;
}

export function getConfigPath(): string {
  const platform = process.platform;
  if (platform === 'darwin') {
    return path.join(os.homedir(), 'Library', 'Application Support', 'Claude', 'claude_desktop_config.json');
  } else if (platform === 'win32') {
    return path.join(process.env.APPDATA ?? os.homedir(), 'Claude', 'claude_desktop_config.json');
  } else {
    return path.join(os.homedir(), '.config', 'Claude', 'claude_desktop_config.json');
  }
}

export async function readConfig(): Promise<ClaudeConfig> {
  const configPath = getConfigPath();
  if (!(await fs.pathExists(configPath))) {
    return { mcpServers: {} };
  }
  const raw = await fs.readFile(configPath, 'utf-8');
  try {
    return JSON.parse(raw) as ClaudeConfig;
  } catch {
    return { mcpServers: {} };
  }
}

export async function writeConfig(config: ClaudeConfig): Promise<void> {
  const configPath = getConfigPath();
  await fs.ensureDir(path.dirname(configPath));
  await fs.writeFile(configPath, JSON.stringify(config, null, 2) + '\n', 'utf-8');
}

export function parseInstallCommand(installStr: string): McpServerConfig {
  const parts = installStr.split(' ');
  const command = parts[0];
  const args = parts.slice(1);
  return { command, args };
}

export function isInstalled(config: ClaudeConfig, name: string): boolean {
  return name in config.mcpServers;
}
