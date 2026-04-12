import axios from 'axios';
import Conf from 'conf';
import chalk from 'chalk';

export interface Tool {
  name: string;
  description: string;
  inputSchema?: object;
}

export interface Server {
  name: string;
  author: string;
  description: string;
  category: string;
  tags: string[];
  install: string;
  package?: string;
  homepage: string;
  license: string;
  official: boolean;
  verified: boolean;
  stars: number;
  installsPerDay: number;
  addedAt: string;
  tools: Tool[];
}

export interface Registry {
  version: string;
  updatedAt: string;
  servers: Server[];
}

const REGISTRY_URL = 'https://raw.githubusercontent.com/Diwakarsrd/MCPHUB/main/registry/servers.json';
const CACHE_TTL_MS = 1000 * 60 * 60; // 1 hour

const store = new Conf({ projectName: 'mcphub' });

export async function fetchRegistry(registryUrl?: string): Promise<Registry> {
  const url = registryUrl ?? (store.get('registryUrl') as string | undefined) ?? REGISTRY_URL;
  const cacheKey = `registry_cache_${url}`;
  const cacheTimeKey = `registry_cache_time_${url}`;

  const cached = store.get(cacheKey) as Registry | undefined;
  const cachedAt = store.get(cacheTimeKey) as number | undefined;

  if (cached && cachedAt && Date.now() - cachedAt < CACHE_TTL_MS) {
    return cached;
  }

  try {
    const { data } = await axios.get<Registry>(url, { timeout: 8000 });
    store.set(cacheKey, data);
    store.set(cacheTimeKey, Date.now());
    return data;
  } catch (err) {
    if (cached) {
      console.warn(chalk.yellow('  Warning: Could not fetch latest registry. Using cached version.'));
      return cached;
    }
    throw new Error(`Failed to fetch registry from ${url}. Check your internet connection.`);
  }
}

export function findServer(registry: Registry, name: string): Server | undefined {
  return registry.servers.find(
    s => s.name === name || s.package === name
  );
}

export function searchServers(registry: Registry, query: string): Server[] {
  const q = query.toLowerCase();
  return registry.servers.filter(s =>
    s.name.includes(q) ||
    s.description.toLowerCase().includes(q) ||
    s.author.toLowerCase().includes(q) ||
    s.category.toLowerCase().includes(q) ||
    s.tags.some(t => t.includes(q))
  );
}

export function formatStars(n: number): string {
  if (n >= 1000) return (n / 1000).toFixed(1) + 'k';
  return String(n);
}

export function formatInstalls(n: number): string {
  if (n >= 1000) return (n / 1000).toFixed(1) + 'k/day';
  return n + '/day';
}
