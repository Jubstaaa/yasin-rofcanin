import { build } from 'astro'
import { parse } from 'node-html-parser'
import { existsSync, readFileSync, rmSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { beforeAll, describe, expect, test } from 'vitest'

import { pages } from '@/lib/navigation'
import { publications } from '@/lib/publications'

const root = fileURLToPath(new URL('..', import.meta.url))
const outDir = join(root, '.astro', 'test-dist')
const html = new Map<string, string>()

const fileOf = (href: string) => join(outDir, href, 'index.html')

beforeAll(async () => {
    rmSync(outDir, { force: true, recursive: true })
    await build({ logLevel: 'error', outDir, root })

    for (const page of pages) {
        html.set(page.href, readFileSync(fileOf(page.href), 'utf8'))
    }
}, 120_000)

function collect(href: string, selector: string, attribute: string) {
    return parse(html.get(href) ?? '')
        .querySelectorAll(selector)
        .map(element => element.getAttribute(attribute) ?? null)
}

describe.each(pages.map(page => [page.href]))('built page %s', href => {
    test('has exactly one h1 and a description', () => {
        expect(collect(href, 'h1', 'class')).toHaveLength(1)
        const [description] = collect(
            href,
            'meta[name="description"]',
            'content'
        )

        expect(description?.length).toBeGreaterThan(50)
    })

    test('serves every image from the site with an alt attribute', () => {
        const sources = collect(href, 'img', 'src')
        const alts = collect(href, 'img', 'alt')

        expect(sources.length).toBeGreaterThan(0)
        expect(sources.every(src => src?.startsWith('/_astro/'))).toBe(true)
        expect(alts.every(alt => alt !== null)).toBe(true)
    })

    test('marks only its own menu entry as current', () => {
        expect(collect(href, 'nav a[aria-current="page"]', 'href')).toEqual([
            href,
        ])
    })

    test('links only to pages that exist', () => {
        const internal = collect(href, 'a', 'href').filter(
            (link): link is string =>
                !!link && link.startsWith('/') && !link.startsWith('//')
        )

        for (const link of internal) {
            expect(existsSync(fileOf(link))).toBe(true)
        }
    })

    test('ships a CSP that pins scripts without unsafe-inline', () => {
        const [policy] = collect(
            href,
            'meta[http-equiv="content-security-policy"]',
            'content'
        )

        expect(policy).toContain("default-src 'self'")
        expect(policy).toMatch(/script-src [^;]*'sha256-/)
        expect(policy).not.toContain("'unsafe-inline'")
    })

    test('has a share image that is built', () => {
        const [image] = collect(href, 'meta[property="og:image"]', 'content')
        const path = new URL(image ?? '').pathname

        expect(existsSync(join(outDir, path))).toBe(true)
    })

    test('is indexable under its own canonical URL', () => {
        expect(collect(href, 'meta[name="robots"]', 'content')).toEqual([])
        expect(collect(href, 'link[rel="canonical"]', 'href')).toEqual([
            new URL(href, 'https://yasinrofcanin.com').href,
        ])
    })

    test('carries no prototype notes', () => {
        expect(html.get(href)).not.toMatch(/prototype|before (public )?launch/i)
    })
})

describe('research page', () => {
    test('lists every publication with its record link', () => {
        const links = collect(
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

    test('asks crawlers not to index it and names no canonical URL', () => {
        const page = parse(readFileSync(join(outDir, '404.html'), 'utf8'))

        expect(
            page.querySelector('meta[name="robots"]')?.getAttribute('content')
        ).toBe('noindex')
        expect(page.querySelector('link[rel="canonical"]')).toBeNull()
        expect(page.querySelector('meta[property="og:url"]')).toBeNull()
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
})
