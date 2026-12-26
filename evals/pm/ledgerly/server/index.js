import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join } from 'node:path';
import { routes } from './routes.js';
import { store } from './store.js';
import { runEndOfTerm, runArchive } from './jobs.js';

const WEB = new URL('../web/', import.meta.url).pathname;
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json' };

function match(method, path) {
  for (const [key, handler] of Object.entries(routes)) {
    const [routeMethod, pattern] = key.split(' ');
    if (routeMethod !== method) continue;
    const names = [];
    const regex = new RegExp(`^${pattern.replace(/:(\w+)/g, (_, name) => { names.push(name); return '([^/]+)'; })}$`);
    const found = path.match(regex);
    if (found) return { handler, params: Object.fromEntries(names.map((name, i) => [name, found[i + 1]])) };
  }
  return null;
}

async function readBody(req) {
  let text = '';
  for await (const chunk of req) text += chunk;
  return text ? JSON.parse(text) : {};
}

createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost');
  const route = match(req.method, url.pathname);
  if (!route) {
    const file = url.pathname === '/' ? 'index.html' : url.pathname.slice(1);
    try {
      const content = await readFile(join(WEB, file));
      res.writeHead(200, { 'content-type': TYPES[extname(file)] ?? 'application/octet-stream' }).end(content);
    } catch {
      res.writeHead(404).end();
    }
    return;
  }
  try {
    // The signed-in user comes from the x-user header; the first member is the default.
    const user = store.members.find((m) => m.id === req.headers['x-user']) ?? store.members[0];
    const result = route.handler({ user, params: route.params, query: Object.fromEntries(url.searchParams), body: await readBody(req) });
    if (Buffer.isBuffer(result)) res.writeHead(200, { 'content-type': 'application/pdf' }).end(result);
    else res.writeHead(200, { 'content-type': 'application/json' }).end(JSON.stringify(result));
  } catch (error) {
    res.writeHead(error.status ?? 500, { 'content-type': 'application/json' }).end(JSON.stringify({ code: error.code ?? 'INTERNAL' }));
  }
}).listen(4173);

setInterval(() => {
  const today = new Date().toISOString().slice(0, 10);
  runEndOfTerm(today);
  runArchive(today);
}, 24 * 60 * 60 * 1000);
