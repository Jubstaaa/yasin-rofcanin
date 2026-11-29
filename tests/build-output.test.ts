import { build } from 'astro'
import { beforeAll, describe, expect, test } from 'bun:test'
import { mkdtempSync, readFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

import { publicationGroups } from '@/lib/publications'
import {
    YOUTUBE_EMBED_ORIGIN,
    YOUTUBE_POSTER_ORIGIN,
    youtubeEmbedUrl,
    youtubePosterUrl,
} from '@/lib/youtube'

let html = ''

beforeAll(async () => {
    const outDir = mkdtempSync(join(tmpdir(), 'astro-dist-'))
    await build({
        logLevel: 'error',
        outDir: outDir,
        root: fileURLToPath(new URL('..', import.meta.url)),
    })
    html = readFileSync(join(outDir, 'index.html'), 'utf8')
}, 120_000)

async function collect(selector: string, attribute: string) {
    const values: (null | string)[] = []
    await new HTMLRewriter()
        .on(selector, {
            element(element) {
                values.push(element.getAttribute(attribute))
            },
        })
        .transform(new Response(html))
        .text()
    return values
}

describe('built homepage', () => {
    test('has exactly one h1', async () => {
        expect(await collect('h1', 'class')).toHaveLength(1)
    })

    test('gives every image an alt attribute', async () => {
        const alts = await collect('img', 'alt')
        expect(alts.length).toBeGreaterThan(0)
        expect(alts.every(alt => alt !== null)).toBe(true)
    })

    test('serves images from the site itself and ships no runtime icon loader', async () => {
        const sources = (await collect('img', 'src')).filter(
            src => !src?.startsWith(YOUTUBE_POSTER_ORIGIN)
        )
        expect(sources.length).toBeGreaterThan(0)
        expect(sources.every(src => src?.startsWith('/_astro/'))).toBe(true)
        expect(html).not.toContain('api.iconify.design')
    })

    test('links every menu entry to an existing section', async () => {
        const targets = (await collect('nav a', 'href')).filter(
            Boolean
        ) as string[]
        const ids = await collect('[id]', 'id')
        expect(targets.length).toBeGreaterThan(0)
        for (const target of targets) expect(ids).toContain(target.slice(1))
    })
})

describe('video facades', () => {
    test('ship no iframe until a video is played', async () => {
        expect(await collect('iframe', 'src')).toHaveLength(0)
    })

    test('label every video distinctly', async () => {
        const labels = await collect('[data-youtube] a', 'aria-label')
        expect(labels).toHaveLength(3)
        expect(new Set(labels).size).toBe(3)
    })
})

describe('publications section', () => {
    test('renders every publication of every group as a link', async () => {
        const expected = publicationGroups.flatMap(group =>
            group.publications.map(publication => publication.href)
        )
        const rendered = await collect('#publications li a', 'href')
        expect(expected.length).toBeGreaterThan(0)
        expect(rendered).toEqual(expected)
    })
})

describe('content security policy', () => {
    test('ships a CSP that pins scripts and frames', async () => {
        const [policy] = await collect(
            'meta[http-equiv="content-security-policy"]',
            'content'
        )
        expect(policy).toContain("default-src 'self'")
        expect(policy).toContain(`frame-src ${YOUTUBE_EMBED_ORIGIN}`)
        expect(policy).toContain(YOUTUBE_POSTER_ORIGIN)
        expect(policy).toMatch(/script-src [^;]*'sha256-/)
        expect(policy).not.toContain("'unsafe-inline'")
    })
})

describe('content security policy coverage', () => {
    test('allows every external origin the page loads from', async () => {
        const [content] = await collect(
            'meta[http-equiv="content-security-policy"]',
            'content'
        )
        const policy = content ?? ''
        const directives = new Map(
            policy
                .split(';')
                .map(part => part.trim().split(/\s+/))
                .map(([name = '', ...sources]) => [name, sources] as const)
        )
        const allowed = (directive: string, url: string) => {
            const sources =
                directives.get(directive) ?? directives.get('default-src') ?? []
            return sources.includes(new URL(url).origin)
        }
        const external = (values: (null | string)[]) =>
            values.filter(
                (value): value is string =>
                    !!value && /^https?:\/\//.test(value)
            )

        const checks: [string, string, string][] = [
            ['img-src', 'img', 'src'],
            ['script-src', 'script', 'src'],
            ['frame-src', 'iframe', 'src'],
        ]
        for (const [directive, selector, attribute] of checks)
            for (const url of external(await collect(selector, attribute)))
                expect([directive, url, allowed(directive, url)]).toEqual([
                    directive,
                    url,
                    true,
                ])

        expect(allowed('img-src', youtubePosterUrl('id'))).toBe(true)
        expect(allowed('frame-src', youtubeEmbedUrl('id'))).toBe(true)
    })
})
