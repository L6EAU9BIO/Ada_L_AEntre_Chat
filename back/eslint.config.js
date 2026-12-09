import js from '@eslint/js'
import global from 'globals'

export default [
  js.configs.recommended,
  {
    languageOptions: {
      globals: globals.node,
    }
    rules: {
      'no-unused-vars':    'error',
      'no-console':        'warn',
      'no-unreachable':    'error',
      'eqeqeq':            ['error', 'always'],
      'prefer-const':      'error'
    }
  }
];