import antfu from '@antfu/eslint-config'
import pluginPrettier from 'eslint-plugin-prettier/recommended'
import pluginTailwindcss from 'eslint-plugin-tailwindcss'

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
    formatters: {
      markdown: 'prettier',
      css: 'prettier',
    },
    ignores: ['./src/routeTree.gen.ts', './src/paraglide/**'],
  },
  // tailwindcss
  {
    extends: [pluginTailwindcss.configs.recommended],
    settings: {
      tailwindcss: {
        cssConfigPath: './src/styles/tailwind.css',
      },
    },
    rules: {
      'tailwindcss/no-custom-classname': 'off',
    },
  },
  pluginPrettier,
)
