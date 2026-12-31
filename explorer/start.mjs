// Starts both globes and the explorer page, all on this machine only.
// Usage: double-click start.cmd in the parent folder, or `node explorer/start.mjs`.
// Ctrl+C stops everything this script started.

import { spawn, spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { connect } from 'node:net';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.dirname(here);
const EXPLORER_PORT = 4100;

const [major, minor] = process.versions.node.split('.').map(Number);
if (major !== 24 || minor < 14) {
  console.error(
    `God's Eye View needs Node 24.14 or a later 24.x; this is ${process.versions.node}.\n` +
      'Install it with:  nvm install 24.22.1   then run start.cmd again.',
  );
  process.exit(1);
}

const services = [
  {
    id: 'gev',
    name: "God's Eye View",
    dir: 'gods-eye-view',
    port: 4173,
    args: ['node_modules/vite/bin/vite.js', '--port', '4173', '--strictPort'],
  },
  {
    id: 'wv-api',
    name: 'WorldView data server',
    dir: 'worldview',
    port: 3001,
    args: ['--env-file-if-exists=server/.env', 'server/index.js'],
  },
  {
    id: 'wv',
    name: 'WorldView',
    dir: 'worldview',
    port: 5173,
    args: ['node_modules/vite/bin/vite.js', '--host', '127.0.0.1', '--port', '5173', '--strictPort'],
  },
];

/** Whether something accepts connections on a local port. */
function isUp(port) {
  const tryHost = (host) =>
    new Promise((resolve) => {
      const socket = connect({ port, host });
      const done = (up) => {
        socket.destroy();
        resolve(up);
      };
      socket.setTimeout(700, () => done(false));
      socket.once('connect', () => done(true));
      socket.once('error', () => done(false));
    });
  return Promise.all([tryHost('127.0.0.1'), tryHost('::1')]).then((r) => r.some(Boolean));
}

// First run on a new machine: install the locked dependencies.
const npmCli = path.join(path.dirname(process.execPath), 'node_modules', 'npm', 'bin', 'npm-cli.js');
for (const dir of new Set(services.map((s) => s.dir))) {
  const cwd = path.join(root, dir);
  if (!existsSync(path.join(cwd, 'package.json'))) {
    console.error(`Missing folder: ${cwd}`);
    process.exit(1);
  }
  if (existsSync(path.join(cwd, 'node_modules', '.package-lock.json'))) continue;
  console.log(`Installing ${dir} (first run only, a few minutes)...`);
  const result = existsSync(npmCli)
    ? spawnSync(process.execPath, [npmCli, 'ci', '--no-audit', '--no-fund'], { cwd, stdio: 'inherit' })
    : spawnSync('npm ci --no-audit --no-fund', { cwd, stdio: 'inherit', shell: true });
  if (result.status !== 0) {
    console.error(`npm ci failed in ${dir}.`);
    process.exit(1);
  }
}

const children = [];
let stopping = false;
function stop(code = 0) {
  if (stopping) return;
  stopping = true;
  for (const child of children) child.kill();
  process.exit(code);
}
process.on('SIGINT', () => stop());
process.on('SIGTERM', () => stop());
process.on('SIGHUP', () => stop());

const FILES = {
  '/': ['index.html', 'text/html; charset=utf-8'],
  '/features.js': ['features.js', 'text/javascript; charset=utf-8'],
};

const server = createServer(async (req, res) => {
  const { pathname } = new URL(req.url, 'http://localhost');
  if (pathname === '/status') {
    const up = await Promise.all(services.map((s) => isUp(s.port)));
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify(Object.fromEntries(services.map((s, i) => [s.id, up[i]]))));
    return;
  }
  const file = FILES[pathname];
  if (!file) {
    res.statusCode = 404;
    res.end('Not found');
    return;
  }
  res.setHeader('Content-Type', file[1]);
  res.setHeader('Cache-Control', 'no-store');
  res.end(await readFile(path.join(here, file[0])));
});
server.once('error', (error) => {
  console.error(
    error.code === 'EADDRINUSE'
      ? `Port ${EXPLORER_PORT} is in use. The explorer may already be running: http://localhost:${EXPLORER_PORT}`
      : error,
  );
  stop(1);
});

server.listen(EXPLORER_PORT, '127.0.0.1', async () => {
  for (const service of services) {
    if (await isUp(service.port)) {
      console.log(`Port ${service.port} is already in use; not starting ${service.name}.`);
      continue;
    }
    const child = spawn(process.execPath, service.args, {
      cwd: path.join(root, service.dir),
      stdio: ['ignore', 'pipe', 'pipe'],
    });
    const log = (chunk) =>
      String(chunk)
        .split('\n')
        .filter((line) => line.trim())
        .forEach((line) => console.log(`[${service.id}] ${line}`));
    child.stdout.on('data', log);
    child.stderr.on('data', log);
    child.on('exit', (code) => {
      if (!stopping) console.log(`[${service.id}] ${service.name} stopped (code ${code}).`);
    });
    children.push(child);
  }
  const url = `http://localhost:${EXPLORER_PORT}`;
  console.log(`\nExplorer: ${url}   (Ctrl+C stops everything)\n`);
  if (process.platform === 'win32' && !process.argv.includes('--no-open'))
    spawn('cmd', ['/c', 'start', '', url], { stdio: 'ignore' });
});
