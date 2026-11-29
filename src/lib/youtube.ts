export const YOUTUBE_EMBED_ORIGIN = 'https://www.youtube-nocookie.com'
export const YOUTUBE_POSTER_ORIGIN = 'https://i.ytimg.com'

export const youtubeEmbedUrl = (id: string): string =>
    `${YOUTUBE_EMBED_ORIGIN}/embed/${id}?autoplay=1&rel=0`

export const youtubePosterUrl = (id: string): string =>
    `${YOUTUBE_POSTER_ORIGIN}/vi/${id}/hqdefault.jpg`

export const youtubeWatchUrl = (id: string): string =>
    `https://www.youtube.com/watch?v=${id}`
