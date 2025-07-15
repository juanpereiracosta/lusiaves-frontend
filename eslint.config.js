import antfu from '@antfu/eslint-config'

export default antfu({
  formatters: true,
  vue: true,
}, {
  // Remember to specify the file glob here, otherwise it might cause the vue plugin to handle non-vue files
  files: ['**/*.vue'],
  rules: {
    'vue/block-order': ['error', {
      order: [['template', 'script'], 'style'],
    }],
    // 'style/eol-last': ['warn', 'never'],
  },
}, {
  rules: {
    'no-console': 'off',
  },
})
