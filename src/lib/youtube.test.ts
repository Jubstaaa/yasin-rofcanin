import { describe, expect, test } from 'bun:test'

import { youtubeEmbedUrl, youtubePosterUrl, youtubeWatchUrl } from './youtube'

describe('youtube urls', () => {
    test('embeds through the privacy-enhanced domain and starts playing', () => {
        const url = new URL(youtubeEmbedUrl('abc-123_X'))
        expect(url.origin).toBe('https://www.youtube-nocookie.com')
        expect(url.pathname).toBe('/embed/abc-123_X')
        expect(url.searchParams.get('autoplay')).toBe('1')
        expect(url.searchParams.get('rel')).toBe('0')
    })

    test('uses the standard poster and watch page', () => {
        expect(youtubePosterUrl('abc')).toBe(
            'https://i.ytimg.com/vi/abc/hqdefault.jpg'
        )
        expect(youtubeWatchUrl('abc')).toBe(
            'https://www.youtube.com/watch?v=abc'
        )
    })
})
