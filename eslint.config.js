import js from '@eslint/js';
import ts from 'typescript-eslint';
import globals from 'globals';

export default ts.config(
  { ignores: ['dist/**', 'playwright-report/**', 'test-results/**'] },
  js.configs.recommended,
  { files: ['tests/**/*.test.mjs'], languageOptions: { globals: { it: 'readonly', expect: 'readonly' } } },
  ts.configs.recommended,
  { files: ['src/**/*.{ts,tsx}', 'public/sw.js'], languageOptions: { globals: { ...globals.browser, ...globals.serviceworker } } },
  { files: ['scripts/**/*.mjs', 'tests/**/*.{ts,mjs}', '*.ts'], languageOptions: { globals: globals.node } },
);
