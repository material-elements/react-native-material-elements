// tsc does not emit hand-written `.d.ts` files, so copy them next to the generated declarations
// and drop the stray copies bob leaves in the JS outputs.
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const srcDir = path.join(root, 'src');
const typesOut = path.join(root, 'lib', 'typescript', 'src');

function walk(dir, visit) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full, visit);
    } else {
      visit(full);
    }
  }
}

let copied = 0;
walk(srcDir, file => {
  if (!file.endsWith('.d.ts') || /__test__|__tests__/.test(file)) {
    return;
  }
  const target = path.join(typesOut, path.relative(srcDir, file));
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.copyFileSync(file, target);
  copied += 1;
});

['commonjs', 'module'].forEach(output => {
  const outDir = path.join(root, 'lib', output);
  if (fs.existsSync(outDir)) {
    walk(outDir, file => file.endsWith('.d.ts') && fs.unlinkSync(file));
  }
});

console.log(`copy-dts: copied ${copied} declaration files`);
