import { node } from '@jubstaa/config/eslint/node'
import astro from 'eslint-plugin-astro'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
    globalIgnores(['.astro']),
    ...node({ tsconfigRootDir: import.meta.dirname }),
    ...astro.configs['jsx-a11y-recommended'],
])
