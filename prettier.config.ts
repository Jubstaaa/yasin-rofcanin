import base from '@jubstaa/config/prettier'

const config = {
    ...base,
    overrides: [{ files: '*.astro', options: { parser: 'astro' } }],
    plugins: ['prettier-plugin-astro', 'prettier-plugin-tailwindcss'],
    tailwindStylesheet: './src/styles/global.css',
}

export default config
