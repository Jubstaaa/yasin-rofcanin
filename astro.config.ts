import sitemap from '@astrojs/sitemap'
import tailwindcss from '@tailwindcss/vite'
import icon from 'astro-icon'
import { defineConfig, fontProviders } from 'astro/config'

export default defineConfig({
    fonts: [
        {
            cssVariable: '--font-gelasio',
            name: 'Gelasio',
            provider: fontProviders.google(),
            styles: ['normal', 'italic'],
            weights: [400],
        },
        {
            cssVariable: '--font-arimo',
            name: 'Arimo',
            provider: fontProviders.google(),
            styles: ['normal'],
            weights: [400, 700],
        },
    ],
    integrations: [icon({ include: { mdi: ['close', 'menu'] } }), sitemap()],
    markdown: { syntaxHighlight: false },
    security: {
        csp: {
            directives: [
                "default-src 'self'",
                "img-src 'self' data:",
                "font-src 'self'",
                "connect-src 'self' https://cloudflareinsights.com",
                "object-src 'none'",
                "base-uri 'self'",
                "form-action 'self'",
                'upgrade-insecure-requests',
            ],
            scriptDirective: {
                resources: ["'self'", 'https://static.cloudflareinsights.com'],
            },
        },
    },
    site: 'https://yasinrofcanin.com',
    vite: { plugins: [tailwindcss()] },
})
