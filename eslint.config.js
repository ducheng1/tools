import antfu from '@antfu/eslint-config'
import pluginPrettier from 'eslint-plugin-prettier/recommended'

export default antfu(
  {
    react: true,
    typescript: true,
    rules: {
      'antfu/consistent-chaining': 'off',
      'antfu/consistent-list-newline': 'off',
      'antfu/curly': 'off',
      'antfu/if-newline': 'off',
      'react-refresh/only-export-components': 'off',
    },
    ignores: ['./src/routeTree.gen.ts'],
  },
  pluginPrettier,
)
