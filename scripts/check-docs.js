// Verifies that every component folder has a docs page and a gallery screen.
// Run with `yarn check:docs`.
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const componentsDir = path.join(root, 'src/packages/react-native-material-elements/src/components');
const docsDir = path.join(root, 'src/packages/react-native-material-elements/docs/docs/pages/components');
const galleryDir = path.join(root, 'gallery/screens');

// Component folder -> docs slug / gallery screen, when they differ from the folder name.
const docsAliases = { Progress: 'progress-bar', Typography: 'text', Stepper: 'quantity-stepper' };
const galleryAliases = { Progress: 'ProgressBar', Typography: 'Text', Stepper: 'QuantityStepper' };
// Internal building blocks that are not public components on their own.
const internal = new Set(['Ripple']);

const kebab = name => name.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();

const folders = fs
  .readdirSync(componentsDir, { withFileTypes: true })
  .filter(entry => entry.isDirectory() && !internal.has(entry.name))
  .map(entry => entry.name);

const problems = [];
folders.forEach(name => {
  const docsSlug = docsAliases[name] || kebab(name);
  if (!fs.existsSync(path.join(docsDir, `${docsSlug}.md`))) {
    problems.push(`${name}: missing docs page docs/docs/pages/components/${docsSlug}.md`);
  }
  const screen = galleryAliases[name] || name;
  if (!fs.existsSync(path.join(galleryDir, `${screen}.tsx`))) {
    problems.push(`${name}: missing gallery screen gallery/screens/${screen}.tsx`);
  }
});

if (problems.length) {
  console.error(`Docs/gallery coverage check failed:\n - ${problems.join('\n - ')}`);
  process.exit(1);
}
console.log(`Docs/gallery coverage OK for ${folders.length} components.`);
