import { defineConfig } from 'eslint/config';
import js from '@eslint/js';
import nextPlugin from '@next/eslint-plugin-next';
import prettierConfig from 'eslint-config-prettier';
import cssPlugin from 'eslint-plugin-css';
import cypressPlugin from 'eslint-plugin-cypress';
import jsxA11yPlugin from 'eslint-plugin-jsx-a11y';
import * as mdxPlugin from 'eslint-plugin-mdx';
import reactPlugin from 'eslint-plugin-react';
import reactHooksPlugin from 'eslint-plugin-react-hooks';
import securityPlugin from 'eslint-plugin-security';
import sonarjsPlugin from 'eslint-plugin-sonarjs';
import globals from 'globals';
import tseslint from 'typescript-eslint';

const tsFiles = ['**/*.ts', '**/*.tsx'];
const jsFiles = ['**/*.js', '**/*.jsx', '**/*.mjs', '**/*.cjs'];
const codeFiles = [...tsFiles, ...jsFiles];
const reactFiles = [
  'src/**/*.{js,jsx,ts,tsx}',
  'mdx-components.tsx',
  'cypress/**/*.{jsx,tsx}',
];
const cypressFiles = [
  'src/**/*.cy.ts',
  'src/**/*.cy.tsx',
  'cypress/**/*.ts',
  'cypress/**/*.tsx',
];

export default defineConfig(
  {
    ignores: [
      '.next/**',
      'node_modules/**',
      'out/**',
      'build/**',
      'coverage/**',
      'next-env.d.ts',
      '**/*.d.ts',
      'cypress/screenshots/**',
      'cypress/videos/**',
      'public/**',
    ],
  },

  // Base JavaScript recommended rules
  {
    files: codeFiles,
    ...js.configs.recommended,
  },

  // Type-aware TypeScript rules (scoped strictly to .ts/.tsx files)
  ...tseslint.configs.recommendedTypeChecked.map((config) => ({
    ...config,
    files: tsFiles,
  })),
  {
    files: tsFiles,
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
    rules: {
      '@typescript-eslint/no-non-null-assertion': 'error',
      '@typescript-eslint/no-unnecessary-condition': 'error',
      '@typescript-eslint/strict-boolean-expressions': [
        'error',
        {
          allowNullableBoolean: true,
        },
      ],
      '@typescript-eslint/switch-exhaustiveness-check': 'error',
      '@typescript-eslint/consistent-type-imports': [
        'error',
        {
          prefer: 'type-imports',
          fixStyle: 'inline-type-imports',
        },
      ],
      '@typescript-eslint/no-magic-numbers': [
        'error',
        {
          ignore: [-1, 0, 1],
          ignoreArrayIndexes: true,
          ignoreDefaultValues: true,
          ignoreEnums: true,
          ignoreNumericLiteralTypes: true,
          ignoreReadonlyClassProperties: true,
          ignoreTypeIndexes: true,
        },
      ],
    },
  },

  // React, React Hooks, JSX Accessibility, and Next.js Core Web Vitals
  {
    files: reactFiles,
    ...reactPlugin.configs.flat.recommended,
    settings: {
      react: {
        version: 'detect',
      },
    },
    rules: {
      ...reactPlugin.configs.flat.recommended.rules,
      'react/no-danger': 'error',
      'react/jsx-no-script-url': 'error',
    },
  },
  {
    files: reactFiles,
    ...reactPlugin.configs.flat['jsx-runtime'],
  },
  {
    files: reactFiles,
    ...reactHooksPlugin.configs.flat.recommended,
    rules: {
      ...reactHooksPlugin.configs.flat.recommended.rules,
      'react-hooks/exhaustive-deps': 'error',
    },
  },
  {
    files: reactFiles,
    ...jsxA11yPlugin.flatConfigs.recommended,
  },
  {
    files: reactFiles,
    ...nextPlugin.flatConfig.coreWebVitals,
  },

  // Preserve CSS definition object linting (formerly plugin:css/standard)
  {
    files: codeFiles,
    ...cssPlugin.configs['flat/standard'],
  },

  // Security rules
  {
    files: codeFiles,
    ...securityPlugin.configs.recommended,
    rules: {
      ...securityPlugin.configs.recommended.rules,
      // Flag unsafe patterns as errors rather than warnings
      'security/detect-buffer-noassert': 'error',
      'security/detect-child-process': 'error',
      'security/detect-disable-mustache-escape': 'error',
      'security/detect-eval-with-expression': 'error',
      'security/detect-new-buffer': 'error',
      'security/detect-no-csrf-before-method-override': 'error',
      'security/detect-non-literal-fs-filename': 'error',
      'security/detect-non-literal-regexp': 'error',
      'security/detect-non-literal-require': 'error',
      'security/detect-object-injection': 'error',
      'security/detect-possible-timing-attacks': 'error',
      'security/detect-pseudoRandomBytes': 'error',
      'security/detect-unsafe-regex': 'error',
      'security/detect-bidi-characters': 'error',
      'security/detect-invisible-characters': 'error',
    },
  },

  // Maintainability, complexity, and security core rules
  {
    files: codeFiles,
    plugins: {
      sonarjs: sonarjsPlugin,
    },
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.node,
      },
    },
    rules: {
      // Complexity and maintainability thresholds
      complexity: ['error', 10],
      'max-depth': ['error', 3],
      'max-statements': ['error', 20],
      'max-params': ['error', 2],
      'sonarjs/cognitive-complexity': ['error', 15],
      'sonarjs/no-identical-functions': 'error',
      'sonarjs/no-identical-conditions': 'error',
      'sonarjs/no-duplicated-branches': 'error',
      'sonarjs/no-all-duplicated-branches': 'error',
      'sonarjs/no-identical-expressions': 'error',
      'sonarjs/no-collapsible-if': 'error',

      // Control flow and clarity
      eqeqeq: ['error', 'always'],
      'no-nested-ternary': 'error',
      'no-else-return': ['error', { allowElseIf: false }],
      'no-param-reassign': 'error',

      // Security hardening
      'no-eval': 'error',
      'no-implied-eval': 'error',
      'no-new-func': 'error',
      'no-script-url': 'error',
    },
  },

  // Architectural boundary enforcement
  {
    files: ['src/utils/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: [
                '**/pages/**',
                '**/components/**',
                '@/pages/**',
                '@/components/**',
              ],
              message: 'Utilities must not import from pages or components.',
            },
            {
              group: ['fs', 'fs/*', 'node:fs', 'node:fs/*'],
              message:
                'Shared utilities must not depend on server-only filesystem modules.',
            },
          ],
        },
      ],
    },
  },
  {
    files: ['src/components/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: ['**/pages/**', '@/pages/**'],
              message:
                'Components must not import from Next.js pages or API routes.',
            },
            {
              group: ['fs', 'fs/*', 'node:fs', 'node:fs/*'],
              message:
                'Client components must not import server-only filesystem modules.',
            },
          ],
        },
      ],
    },
  },

  // CommonJS config files
  {
    files: ['next.config.js', 'postcss.config.js'],
    languageOptions: {
      sourceType: 'commonjs',
      globals: {
        ...globals.node,
      },
    },
  },

  // Config files may contain numeric styling/layout constants
  {
    files: ['tailwind.config.ts', 'cypress.config.ts'],
    rules: {
      '@typescript-eslint/no-magic-numbers': 'off',
    },
  },

  // Cypress test files
  {
    files: cypressFiles,
    ...cypressPlugin.configs.recommended,
    rules: {
      ...cypressPlugin.configs.recommended.rules,
      'cypress/no-pause': 'error',
      'cypress/no-debug': 'error',
      'cypress/no-async-before': 'error',
      '@typescript-eslint/no-magic-numbers': 'off',
      // Prevent focused and accidentally skipped tests
      'no-restricted-properties': [
        'error',
        {
          object: 'describe',
          property: 'only',
          message: 'Do not commit focused tests (describe.only).',
        },
        {
          object: 'it',
          property: 'only',
          message: 'Do not commit focused tests (it.only).',
        },
        {
          object: 'context',
          property: 'only',
          message: 'Do not commit focused tests (context.only).',
        },
        {
          object: 'describe',
          property: 'skip',
          message: 'Do not commit skipped tests (describe.skip).',
        },
        {
          object: 'it',
          property: 'skip',
          message: 'Do not commit skipped tests (it.skip).',
        },
        {
          object: 'context',
          property: 'skip',
          message: 'Do not commit skipped tests (context.skip).',
        },
      ],
      'no-restricted-globals': [
        'error',
        {
          name: 'xit',
          message: 'Do not commit skipped tests (xit).',
        },
        {
          name: 'xdescribe',
          message: 'Do not commit skipped tests (xdescribe).',
        },
        {
          name: 'xcontext',
          message: 'Do not commit skipped tests (xcontext).',
        },
      ],
    },
  },

  // Cypress support files use `declare global { namespace Cypress { ... } }` for command typing
  {
    files: ['cypress/support/**/*.ts'],
    rules: {
      '@typescript-eslint/no-namespace': ['error', { allowDeclarations: true }],
    },
  },

  // MDX content files
  {
    ...mdxPlugin.flat,
    files: ['**/*.mdx'],
  },

  // Disable ESLint formatting rules that conflict with Prettier (must be last)
  prettierConfig,

  // Re-enable Prettier-safe curly rule disabled by eslint-config-prettier
  {
    files: codeFiles,
    rules: {
      curly: ['error', 'all'],
    },
  }
);
