module.exports = {
    env: {
        'node': true,
        'commonjs': true
    },

    extends: [
        'eslint:recommended',
        'plugin:vue/recommended'
    ],

    parserOptions: {
        parser: 'babel-eslint'
    },

    rules: {
        'no-prototype-builtins': 'off',
        'quote-props': ['error', 'consistent'],
        'quotes': ['error', 'single'],
        'semi': [2, 'always', { 'omitLastInOneLineBlock': true}],
        'space-before-function-paren': ['error', 'never'],
        'object-shorthand': 'error',
        'vue/no-v-html': 'off',
        'vue/html-indent': ['error', 4],
        'vue/multi-word-component-names': 'off',
        'vue/no-mutating-props': 'off',
        'vue/valid-v-slot': 'off',
        'vue/html-closing-bracket-newline': ['error', {
            'singleline': 'never',
            'multiline': 'never'
        }],
        'max-len': ['warn', {
            'code': 200,
            'ignoreComments': true,
            'ignoreUrls': true,
            'ignoreStrings': true,
            'ignoreTemplateLiterals': true
        }],
        'space-before-blocks': 'error',
        'object-curly-spacing': ['error', 'always'],
    },
    overrides: [
      {
        files: [
          '**/__tests__/*.{j,t}s?(x)',
          '**/tests/unit/**/*.spec.{j,t}s?(x)'
        ],
        env: {
          jest: true
        }
      }
    ]
};
