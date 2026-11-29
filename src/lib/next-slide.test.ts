import { describe, expect, test } from 'bun:test'

import { nextSlide } from './next-slide'

describe('nextSlide', () => {
    test('advances to the following slide', () => {
        expect(nextSlide(0, 500, 3)).toBe(1)
        expect(nextSlide(500, 500, 3)).toBe(2)
    })

    test('wraps from the last slide back to the first', () => {
        expect(nextSlide(1000, 500, 3)).toBe(0)
    })

    test('rounds a half-scrolled position to the nearest slide', () => {
        expect(nextSlide(240, 500, 3)).toBe(1)
        expect(nextSlide(260, 500, 3)).toBe(2)
    })
})
