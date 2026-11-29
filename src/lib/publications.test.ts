import { describe, expect, test } from 'bun:test'

import { publicationGroups } from './publications'

const publications = publicationGroups.flatMap(group => group.publications)

describe('publicationGroups', () => {
    test('has three groups with an intro and at least one publication', () => {
        expect(publicationGroups).toHaveLength(3)
        for (const group of publicationGroups) {
            expect(group.intro).not.toBe('')
            expect(group.publications.length).toBeGreaterThan(0)
        }
    })

    test('links every publication over https', () => {
        for (const { href } of publications)
            expect(new URL(href).protocol).toBe('https:')
    })

    test('lists every publication once', () => {
        const hrefs = publications.map(publication => publication.href)
        expect(new Set(hrefs).size).toBe(hrefs.length)
    })

    test('gives every publication its own title', () => {
        const awaitingOwner = new Set([
            'https://psycnet.apa.org/record/2017-24675-001',
        ])
        const titles = publications
            .filter(publication => !awaitingOwner.has(publication.href))
            .map(publication =>
                publication.title
                    .normalize('NFKC')
                    .replaceAll('\u2010', '-')
                    .replace(/\.$/, '')
                    .trim()
                    .toLowerCase()
            )
        expect(new Set(titles).size).toBe(titles.length)
    })
})
