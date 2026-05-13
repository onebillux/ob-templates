const react = require('eslint-plugin-react');
const eslintPluginReactHooks = require('eslint-plugin-react-hooks');
const eslintPluginPrettier = require('eslint-plugin-prettier');
const pluginSonarjs = require('eslint-plugin-sonarjs');
const unUsedImports = require('eslint-plugin-unused-imports');
const pluginSecurity = require('eslint-plugin-security');
const js = require('@eslint/js');
const globals = require('globals');

module.exports = [
  {
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      parserOptions: {
        ecmaFeatures: {
          jsx: true,
        },
      },
      globals: {
        ...globals?.browser,
        ...globals?.node,
        window: true,
        document: true,
        process: true,
        console: true,
      },
    },
    settings: {
      react: {
        version: 'detect',
      },
    },
    files: ['**/*.js', '**/*.cjs', '**/*.mjs', '**/*.jsx'],
    plugins: {
      react,
      'react-hooks': eslintPluginReactHooks,
      prettier: eslintPluginPrettier,
      'unused-imports': unUsedImports,
      sonarjs: pluginSonarjs,
      security: pluginSecurity,
    },
    rules: {
      ...js.configs.recommended.rules,
      ...pluginSonarjs.configs.recommended.rules,

      // Security plugin rules
      ...pluginSecurity.configs.recommended.rules,
      'prettier/prettier': 'error',

      'react/jsx-uses-react': 'off',
      'react/react-in-jsx-scope': 'off',
      // Ensure that variables used in JSX are marked as used.
      'react/jsx-uses-vars': 'error',
      // Enforce modern variable declarations
      'no-var': 'error',
      'prefer-const': 'error',

      // Configure no-unused-vars for React:
      // - Ignore variables starting with "_" (e.g., unused parameters)
      // - Ignore the React import when using the new JSX transform.
      'no-unused-vars': [
        'error',
        {
          vars: 'all',
          args: 'after-used',
          ignoreRestSiblings: false,
          argsIgnorePattern: '^_',
          varsIgnorePattern: '^React$',
        },
      ],
      // ✅ Additional react-hooks rules (optional, not in the default recommended)
      'react-hooks/exhaustive-deps': 'error', // Checks dependencies of useEffect, etc.

      'no-console': ['error', { allow: ['warn', 'error'] }],
      'unused-imports/no-unused-imports': 'error',

      // SonarJS rules
      'sonarjs/cognitive-complexity': ['warn', 19],
      'sonarjs/no-nested-template-literals': 'warn',
      'sonarjs/no-small-switch': 'warn',
      'sonarjs/prefer-immediate-return': 'warn',
      'sonarjs/no-ignored-return': 'warn',
      'sonarjs/no-all-duplicated-branches': 'error',
      'sonarjs/no-element-overwrite': 'error',
      'sonarjs/no-identical-functions': 'error',
      'sonarjs/no-inverted-boolean-check': 'error',
      'sonarjs/no-collapsible-if': 'warn',
      'sonarjs/no-extra-arguments': 'error',
      'sonarjs/no-nested-functions': 'off',
      'security/detect-object-injection': 'off',
      'sonarjs/no-nested-conditional': 'off',
    },
  },
];
