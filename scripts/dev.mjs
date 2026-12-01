#!/usr/bin/env node
import { spawn, execFileSync } from 'node:child_process';

// Fail before spawning two child processes when the repository runtime
// contract is unsupported. This prevents a healthy-looking frontend from
// hiding a backend that exits immediately during bootstrap.
try {
  execFileSync(process.execPath, ['scripts/runtime-preflight.mjs'], { stdio: 'inherit' });
} catch (error) {
  process.exit(error?.status || 1);
}

function spawnNpm(args) {
  if (process.platform !== 'win32') {
    return spawn('npm', args, { stdio: 'inherit' });
  }

  return spawn(
    process.env.ComSpec || 'cmd.exe',
    ['/d', '/s', '/c', `npm.cmd ${args.join(' ')}`],
    { stdio: 'inherit', windowsHide: true },
  );
}

const children = [
  spawnNpm(['--prefix', 'backend', 'run', 'dev']),
  spawnNpm(['--prefix', 'frontend', 'run', 'dev']),
];

let shuttingDown = false;
function shutdown(code = 0) {
  if (shuttingDown) return;
  shuttingDown = true;
  for (const child of children) {
    if (!child.killed) child.kill('SIGTERM');
  }
  setTimeout(() => process.exit(code), 500);
}

for (const child of children) {
  child.on('error', (error) => {
    console.error('TITECH_DEV_CHILD_PROCESS_FAILED', error?.message || error);
    shutdown(1);
  });
  child.on('exit', (code, signal) => {
    if (shuttingDown) return;
    if (signal || (typeof code === 'number' && code !== 0)) shutdown(code || 1);
  });
}

process.on('SIGINT', () => shutdown(0));
process.on('SIGTERM', () => shutdown(0));
