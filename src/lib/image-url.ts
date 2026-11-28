export const CDN_BASE_URL =
    'https://yasinrofcanin.fra1.cdn.digitaloceanspaces.com'

export const imageUrl = (name: string): string =>
    `${CDN_BASE_URL}/images/${name}`
