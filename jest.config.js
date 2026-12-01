module.exports = {
  preset: 'react-native',
  collectCoverage: true,
  coverageDirectory: './coverage',
  collectCoverageFrom: ['src/**/*.{js,ts,tsx}'],

  coveragePathIgnorePatterns: [
    '/node_modules',
    './examples',
    './docs',
    './__test__',
    'style.ts',
    'styles.ts',
    'index.ts',
    'd.ts',
    '.consts.ts',
    '.enum.ts',
    '/config/',
    '/coverage/',
    '/lib/',
    '.eslintrc.js',
    '.prettierrc.js',
    'babel.config.js',
  ],

  testPathIgnorePatterns: ['/node_modules', '/e2e', '/lib/'],

  coverageReporters: ['html', 'text', 'lcov', 'text-summary'],

  moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx', 'json', 'node', 'mjs', 'svg', 'png'],
  moduleNameMapper: {
    // The package `main` points at the (git-ignored) build output, so tests resolve the sources instead.
    '^(\\.\\./)+src/packages/react-native-material-elements$': '<rootDir>/src/packages/react-native-material-elements/src',
  },
  testEnvironment: 'node',

  setupFiles: ['./jest.setup.ts'],

  coverageThreshold: {
    global: {
      statements: 95,
      branches: 90,
      functions: 94,
      lines: 95,
    },
  },
};
