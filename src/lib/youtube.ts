export const youtubeEmbedUrl = (id: string): string =>
    `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`

export const youtubePosterUrl = (id: string): string =>
    `https://i.ytimg.com/vi/${id}/hqdefault.jpg`

export const youtubeWatchUrl = (id: string): string =>
    `https://www.youtube.com/watch?v=${id}`
