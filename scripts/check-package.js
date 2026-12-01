// Packs the built library (run `yarn build:lib` first) and validates the tarball with publint and arethetypeswrong.
// Warnings from publint are informational for a React Native package (bob's `module` output has no `exports` map);
// publint errors and attw type problems fail the check.
const { execFileSync, spawnSync } = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');

const root = path.resolve(__dirname, '..');
const pkgDir = path.join(root, 'src/packages/react-native-material-elements');
const bin = name => path.join(root, 'node_modules/.bin', name);
const packDir = fs.mkdtempSync(path.join(os.tmpdir(), 'rnme-package-'));

let code = 0;
try {
  const output = execFileSync('npm', ['pack', '--ignore-scripts', '--json', '--pack-destination', packDir], {
    cwd: pkgDir,
    encoding: 'utf8',
  });
  const tarball = path.join(packDir, JSON.parse(output)[0].filename);

  const checks = [
    ['publint', ['run', tarball, '--level', 'error']],
    ['attw', [tarball, '--profile', 'node16', '--ignore-rules', 'cjs-resolves-to-esm']],
  ];
  checks.forEach(([name, args]) => {
    const result = spawnSync(bin(name), args, { stdio: 'inherit' });
    if (result.status !== 0) {
      console.error(`${name} failed`);
      code = 1;
    }
  });
} finally {
  fs.rmSync(packDir, { recursive: true, force: true });
}
process.exit(code);
