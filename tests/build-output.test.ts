import { build } from 'astro'
import { beforeAll, describe, expect, test } from 'bun:test'
import { existsSync, readFileSync, rmSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

import { pages } from '@/lib/navigation'
import { publications } from '@/lib/publications'

const root = fileURLToPath(new URL('..', import.meta.url))
const outDir = join(root, '.astro', 'test-dist')
const html = new Map<string, string>()

const fileOf = (href: string) => join(outDir, href, 'index.html')

beforeAll(async () => {
    rmSync(outDir, { force: true, recursive: true })
    await build({ logLevel: 'error', outDir, root })
    for (const page of pages)
        html.set(page.href, readFileSync(fileOf(page.href), 'utf8'))
}, 120_000)

async function collect(href: string, selector: string, attribute: string) {
    const values: (null | string)[] = []
    await new HTMLRewriter()
        .on(selector, {
            element(element) {
                values.push(element.getAttribute(attribute))
            },
        })
        .transform(new Response(html.get(href)))
        .text()
    return values
}

describe.each(pages.map(page => [page.href]))('built page %s', href => {
    test('has exactly one h1 and a description', async () => {
        expect(await collect(href, 'h1', 'class')).toHaveLength(1)
        const [description] = await collect(
            href,
            'meta[name="description"]',
            'content'
        )
        expect(description?.length).toBeGreaterThan(50)
    })

    test('serves every image from the site with an alt attribute', async () => {
        const sources = await collect(href, 'img', 'src')
        const alts = await collect(href, 'img', 'alt')
        expect(sources.length).toBeGreaterThan(0)
        expect(sources.every(src => src?.startsWith('/_astro/'))).toBe(true)
        expect(alts.every(alt => alt !== null)).toBe(true)
    })

    test('marks only its own menu entry as current', async () => {
        expect(
            await collect(href, 'nav a[aria-current="page"]', 'href')
        ).toEqual([href])
    })

    test('links only to pages that exist', async () => {
        const internal = (await collect(href, 'a', 'href')).filter(
            (link): link is string =>
                !!link && link.startsWith('/') && !link.startsWith('//')
        )
        for (const link of internal) expect(existsSync(fileOf(link))).toBe(true)
    })

    test('ships a CSP that pins scripts without unsafe-inline', async () => {
        const [policy] = await collect(
            href,
            'meta[http-equiv="content-security-policy"]',
            'content'
        )
        expect(policy).toContain("default-src 'self'")
        expect(policy).toMatch(/script-src [^;]*'sha256-/)
        expect(policy).not.toContain("'unsafe-inline'")
    })

    test('has a share image that is built', async () => {
        const [image] = await collect(
            href,
            'meta[property="og:image"]',
            'content'
        )
        const path = new URL(image ?? '').pathname
        expect(existsSync(join(outDir, path))).toBe(true)
    })

    test('carries no prototype notes', () => {
        expect(html.get(href)).not.toMatch(/prototype|before (public )?launch/i)
    })
})

describe('research page', () => {
    test('lists every publication with its record link', async () => {
        const links = await collect(
            '/research/',
            '[data-text] a[target="_blank"]',
            'href'
        )
        expect(links).toEqual(publications.map(p => p.href))
    })
})

describe('not found page', () => {
    test('is built where nginx looks for it', () => {
        expect(existsSync(join(outDir, '404.html'))).toBe(true)
    })
})

describe('crawler files', () => {
    test('the sitemap lists every page and nothing else', () => {
        const sitemap = readFileSync(join(outDir, 'sitemap-0.xml'), 'utf8')
        const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(
            match => new URL(match[1] ?? '').pathname
        )
        expect(urls.toSorted()).toEqual(pages.map(page => page.href).toSorted())
    })

    test('robots.txt points at the sitemap index that is built', () => {
        const robots = readFileSync(join(outDir, 'robots.txt'), 'utf8')
        const [, url] = /^Sitemap: (.+)$/m.exec(robots) ?? []
        expect(existsSync(join(outDir, new URL(url ?? '').pathname))).toBe(true)
    })

    test('the manifest names icons that exist', () => {
        const manifest = JSON.parse(
            readFileSync(join(outDir, 'manifest.webmanifest'), 'utf8')
        ) as { icons: { src: string }[] }
        for (const icon of manifest.icons)
            expect(existsSync(join(outDir, icon.src))).toBe(true)
    })
})
