import { writeFileSync, readFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

const TARGET = resolve(process.cwd(), 'public/data/rankings.json');
const ENDPOINT = `https://magiconline.net/live.json?${Date.now()}`;

const res = await fetch(ENDPOINT, {
  headers: {
    'User-Agent':
      'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
    Referer: 'https://magiconline.net/',
    Accept: 'application/json, */*',
  },
});

if (!res.ok) {
  throw new Error(`Failed to fetch live rankings: HTTP ${res.status}`);
}

const data = await res.json();
if (!data || !Array.isArray(data.servers) || data.servers.length === 0) {
  throw new Error('Unexpected rankings payload');
}

const serialized = JSON.stringify(data);
const prev = existsSync(TARGET) ? readFileSync(TARGET, 'utf8') : '';
if (prev !== serialized) {
  writeFileSync(TARGET, serialized, 'utf8');
  console.log(`Updated rankings.json (${data.servers.length} servers, updated=${data.updated})`);
} else {
  console.log('Rankings unchanged');
}
