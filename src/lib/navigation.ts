export const pages = [
    { href: '/', label: 'Home' },
    { href: '/about/', label: 'About' },
    { href: '/research/', label: 'Research' },
    { href: '/leadership/', label: 'Leadership' },
    { href: '/speaking/', label: 'Speaking' },
    { href: '/perspectives/', label: 'Perspectives' },
    { href: '/contact/', label: 'Contact' },
] as const

export const email = 'Y.Rofcanin@bath.ac.uk'

export const researchPortal =
    'https://researchportal.bath.ac.uk/en/persons/yasin-rofcanin/'

export function isCurrent(href: string, pathname: string): boolean {
    const path = pathname.endsWith('/') ? pathname : `${pathname}/`

    return href === '/' ? path === '/' : path.startsWith(href)
}
