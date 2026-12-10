import { describe, expect, test } from 'bun:test'

import { isCurrent } from './navigation'

describe('isCurrent', () => {
    test('marks the home link only on the home page', () => {
        expect(isCurrent('/', '/')).toBe(true)
        expect(isCurrent('/', '/about/')).toBe(false)
    })

    test('marks a section link with or without the trailing slash', () => {
        expect(isCurrent('/about/', '/about/')).toBe(true)
        expect(isCurrent('/about/', '/about')).toBe(true)
        expect(isCurrent('/about/', '/research/')).toBe(false)
    })
})
