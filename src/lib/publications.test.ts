import { describe, expect, test } from 'vitest'

import { countLabel, matches, publications, searchText } from './publications'

const record = (index: number) => {
    const publication = publications[index]

    if (!publication) {
        throw new Error('missing publication')
    }

    return {
        text: searchText(publication),
        theme: publication.theme,
        year: String(publication.year),
    }
}

const none = { query: '', theme: '', year: '' }

describe('publication filter', () => {
    test('keeps every record when nothing is selected', () => {
        expect(publications.every((_, i) => matches(record(i), none))).toBe(
            true
        )
    })

    test('searches title, authors and journal without case or accents', () => {
        expect(matches(record(9), { ...none, query: 'MIT SLOAN' })).toBe(true)
        expect(matches(record(0), { ...none, query: 'bakker' })).toBe(true)
        expect(matches(record(0), { ...none, query: 'surveillance' })).toBe(
            false
        )
    })

    test('combines the year and theme filters', () => {
        expect(matches(record(9), { ...none, year: '2025' })).toBe(true)
        expect(matches(record(0), { ...none, year: '2025' })).toBe(false)
        expect(
            matches(record(3), {
                ...none,
                theme: 'Future of work',
                year: '2026',
            })
        ).toBe(true)
        expect(matches(record(3), { ...none, theme: 'Work–family' })).toBe(
            false
        )
    })

    test('counts records in singular and plural', () => {
        expect(countLabel(1)).toBe('1 selected record')
        expect(countLabel(10)).toBe('10 selected records')
    })
})
