import js from '@eslint/js'
import globals from 'globals'

export default [
  { ignores: ['dist/**', 'node_modules/**', 'worker/node_modules/**', 'worker/.wrangler/**'] },
  js.configs.recommended,
  {
    files: ['src/**/*.js'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: { ...globals.browser, google: 'readonly', confetti: 'readonly', FundraiseUp: 'readonly' },
    },
    // Older code repeats `var i` in loops and declares in case blocks. These are
    // harmless as written, so they warn rather than fail the build.
    rules: {
      'no-redeclare': 'warn',
      'no-case-declarations': 'warn',
      'no-prototype-builtins': 'warn',
      'no-unused-vars': ['warn', { args: 'none', caughtErrors: 'none' }],
      'no-empty': ['warn', { allowEmptyCatch: true }],
    },
  },
  {
    // Cloudflare Worker (runs on Workers, scripts and tests run in Node)
    files: ['worker/**/*.js', 'worker/**/*.mjs'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: { ...globals.serviceworker, ...globals.node },
    },
  },
  {
    files: ['*.config.js'],
    languageOptions: { globals: { ...globals.node } },
  },
  {
    // Tests run in Node, and the callbacks passed to page.evaluate run in the browser
    files: ['tests/**/*.cjs'],
    languageOptions: { sourceType: 'commonjs', globals: { ...globals.node, ...globals.browser } },
  },
]
