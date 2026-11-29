module.exports = {
  root: true,
  extends: ['@react-native', 'plugin:testing-library/react'],
  ignorePatterns: ['.eslintrc.js', '**/*.config.js', '**/*.setup.ts'],
  env: { jest: true },
  parserOptions: {
    sourceType: 'module',
    useJSXTextNode: true,
    tsconfigRootDir: __dirname,
    project: './tsconfig.json',
  },
  plugins: ['unused-imports'],
  overrides: [
    {
      files: ['src/**/*.{ts,tsx,js,jsx}'],
      rules: {
        'object-curly-spacing': ['error', 'always'],
        'unused-imports/no-unused-imports': 'error',
        '@typescript-eslint/no-explicit-any': 'error',
        '@typescript-eslint/ban-ts-comment': ['error', { 'ts-ignore': true, 'ts-expect-error': 'allow-with-description' }],
        complexity: ['warn', 8],
        'import/extensions': 0,
        'react/jsx-filename-extension': [2, { extensions: ['.tsx'] }],
      },
    },
  ],
};
