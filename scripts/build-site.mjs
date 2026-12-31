// Builds the online site into dist/: the explorer at /, WorldView at /worldview/.
import { execFileSync } from 'node:child_process';
import { cpSync, mkdirSync, renameSync, rmSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const dist = path.join(root, 'dist');
const app = path.join(dist, 'worldview');
const run = (script, ...args) =>
  execFileSync(process.execPath, [path.join('node_modules', script), ...args], {
    cwd: path.join(root, 'worldview'),
    stdio: 'inherit',
  });

rmSync(dist, { recursive: true, force: true });
mkdirSync(dist);
run('typescript/bin/tsc', '-b');
run('vite/bin/vite.js', 'build', '--base', '/worldview/', '--outDir', '../dist/worldview', '--emptyOutDir');
// vite-plugin-cesium repeats the base path inside the output folder.
renameSync(path.join(app, 'worldview', 'cesium'), path.join(app, 'cesium'));
rmSync(path.join(app, 'worldview'), { recursive: true });

for (const file of ['index.html', 'features.js']) cpSync(path.join(root, 'explorer', file), path.join(dist, file));
