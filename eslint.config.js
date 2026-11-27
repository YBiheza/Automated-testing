import js from "@eslint/js";
import globals from "globals";

export default [
  {
    ignores: [
      'node_modules/**',
      'mochawesome-report/**',
      'coverage/**',
      'dist/**',
      'build/**',
    ],
  },
  js.configs.recommended,
  {
    files: ['**/*.test.js'],
    plugins: { js }, 
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: {
        ...globals.mocha,
      },
    },
  },
];