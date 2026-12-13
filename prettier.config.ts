import { tailwind } from '@jubstaa/config/prettier/tailwind'

const base = tailwind({ stylesheet: './src/styles/global.css' })

const config = {
    ...base,
    overrides: [{ files: '*.astro', options: { parser: 'astro' } }],
    plugins: ['prettier-plugin-astro', ...(base.plugins ?? [])],
}

export default config
