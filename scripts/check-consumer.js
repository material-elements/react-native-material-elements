// Packs the library, installs the tarball into a throwaway consumer project and type-checks an import of the public API.
// Catches broken declarations (missing files, `.ts` import paths, unresolved modules) that only show up for consumers.
// Run with `yarn check:consumer` after `yarn build:lib`.
const { execFileSync, spawnSync } = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');

const root = path.resolve(__dirname, '..');
const pkgDir = path.join(root, 'src/packages/react-native-material-elements');
const consumerDir = path.join(root, '.consumer-check');
const installDir = path.join(consumerDir, 'node_modules/react-native-material-elements');
const packDir = fs.mkdtempSync(path.join(os.tmpdir(), 'rnme-pack-'));

const cleanup = () => {
  fs.rmSync(consumerDir, { recursive: true, force: true });
  fs.rmSync(packDir, { recursive: true, force: true });
};

const run = () => {
  const packOutput = execFileSync('npm', ['pack', '--ignore-scripts', '--json', '--pack-destination', packDir], {
    cwd: pkgDir,
    encoding: 'utf8',
  });
  const tarball = path.join(packDir, JSON.parse(packOutput)[0].filename);

  fs.rmSync(consumerDir, { recursive: true, force: true });
  fs.mkdirSync(installDir, { recursive: true });
  execFileSync('tar', ['-xzf', tarball, '-C', installDir, '--strip-components=1']);

  fs.writeFileSync(
    path.join(consumerDir, 'tsconfig.json'),
    JSON.stringify({
      extends: '../node_modules/@react-native/typescript-config/tsconfig.json',
      compilerOptions: { noEmit: true, skipLibCheck: false, types: [], typeRoots: ['../node_modules/@types'] },
      include: ['index.tsx'],
    }),
  );
  fs.writeFileSync(
    path.join(consumerDir, 'index.tsx'),
    [
      "import React from 'react';",
      "import { Button, TextField, Switch, useThemeMode } from 'react-native-material-elements';",
      '',
      'export const Example = () => {',
      '  const { isDark } = useThemeMode();',
      "  return <><Button label={isDark ? 'Dark' : 'Light'} /><TextField placeholder=\"Name\" /><Switch /></>;",
      '};',
      '',
    ].join('\n'),
  );

  const tsc = spawnSync(path.join(root, 'node_modules/.bin/tsc'), ['-p', consumerDir], { cwd: root, encoding: 'utf8' });
  // Declarations are checked with `skipLibCheck: false`. Broken references (unresolved names, modules or exports) and any
  // error in the consumer file fail the check. Interface compatibility errors against React Native's own types
  // (TS2320, TS2430, ...) are known and not reported.
  const brokenReference = /error TS(2304|2305|2307|2552|2614|2724):/;
  const ours = `${tsc.stdout}${tsc.stderr}`
    .split('\n')
    .filter(
      line =>
        /^\.consumer-check\/index\.tsx/.test(line) ||
        (/^\.consumer-check\/node_modules\/react-native-material-elements/.test(line) && brokenReference.test(line)),
    );

  if (ours.length) {
    console.error(`Consumer type check failed:\n${ours.join('\n')}`);
    return 1;
  }
  console.log('Consumer type check OK.');
  return 0;
};

let code = 1;
try {
  code = run();
} finally {
  cleanup();
}
process.exit(code);
