import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'
import { defineConfig, globalIgnores } from 'eslint/config'
import simpleImportSort from 'eslint-plugin-simple-import-sort';

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    plugins: {
      'simple-import-sort': simpleImportSort,
    },
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs['recommended-latest'],
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
    },
    rules: {
      'react-hooks/exhaustive-deps': 'warn',
      'semi': ['error', 'always'],

      'simple-import-sort/exports': 'error',
      'simple-import-sort/imports': ['error', {
        groups: [
          [
            '^react',              // React-бібліотеки
            '^@?\\w',              // зовнішні пакети
            '^@/',                 // alias-імпорти
            '^\\.\\.(?!/?$)',      // з батьківських папок
            '^\\./(?=.*/)(?!/?$)', // з підпапок
            '^\\./?$',             // з поточної папки
            '^.+\\.?(css|scss)$',  // стилі в кінці
          ]
        ],
      }],
    },
  },
])
