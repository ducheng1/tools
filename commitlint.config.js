import { defineConfig } from 'cz-git'

// https://cz-git.qbb.sh/config/
export default defineConfig({
  extends: '@commitlint/config-conventional',
  rules: {
    'header-max-length': [2, 'always', 72],
    'footer-leading-blank': [1, 'always'],
    'body-leading-blank': [1, 'always'],
  },
})
