import tailwindcss from '@tailwindcss/vite'
import icon from 'astro-icon'
import { defineConfig, fontProviders } from 'astro/config'

import { CDN_BASE_URL } from './src/lib/image-url'
import { YOUTUBE_EMBED_ORIGIN, YOUTUBE_POSTER_ORIGIN } from './src/lib/youtube'

export default defineConfig({
    fonts: [
        {
            cssVariable: '--font-quattrocento-sans',
            name: 'Quattrocento Sans',
            provider: fontProviders.google(),
            styles: ['normal'],
            weights: [400, 700],
        },
        {
            cssVariable: '--font-rancho',
            name: 'Rancho',
            provider: fontProviders.google(),
            styles: ['normal'],
            weights: [400],
        },
    ],
    integrations: [
        icon({
            include: {
                mdi: [
                    'close',
                    'email',
                    'linkedin',
                    'menu',
                    'pencil',
                    'school',
                    'send',
                ],
            },
        }),
    ],

    security: {
        csp: {
            directives: [
                "default-src 'self'",
                `img-src 'self' data: ${CDN_BASE_URL} ${YOUTUBE_POSTER_ORIGIN}`,
                "font-src 'self'",

                "connect-src 'self' https://cloudflareinsights.com",
                `frame-src ${YOUTUBE_EMBED_ORIGIN}`,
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
    vite: { plugins: [tailwindcss()] },
})
