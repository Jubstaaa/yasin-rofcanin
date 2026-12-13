import { researchPortal } from '@/lib/navigation'

export const themes = [
    'Future of work',
    'Proactive work & leadership',
    'Work–family',
] as const

export interface Publication {
    authors: string
    href: string
    theme: Theme
    title: string
    venue: string
    year: number
}

type Theme = (typeof themes)[number]

export const publications: Publication[] = [
    {
        authors:
            'Wang, S., Rofcanin, Y., Las Heras, M., Scharp, Y., Bakker, A., Ererdi, C. & Bosch, M. J.',
        href: researchPortal,
        theme: 'Work–family',
        title: 'From playful work design to playful family design: How personality and compassionate love shape playfulness across domains',
        venue: 'Applied Psychology: An International Review',
        year: 2026,
    },
    {
        authors:
            'Jiang, Y., Pan, Y., Rofcanin, Y., Shang, Y., Las Heras, M. & Russo, M.',
        href: 'https://doi.org/10.1002/job.70107',
        theme: 'Work–family',
        title: 'Support at Work, Capitalization at Home: The Interpersonal Effects of Family-Supportive Supervisor Behaviors',
        venue: 'Journal of Organizational Behavior',
        year: 2026,
    },
    {
        authors: 'Rofcanin, Y., Las Heras, M., Bosch, M. J. & Ererdi, C.',
        href: 'https://doi.org/10.1177/23409444261416543',
        theme: 'Work–family',
        title: 'What Happens at Home Stays at Home: Dynamics of Work–Family Processes in Remote Work Settings',
        venue: 'BRQ Business Research Quarterly',
        year: 2026,
    },
    {
        authors: 'Patel, P., Rofcanin, Y., Kamasak, R. & Belitski, M.',
        href: 'https://doi.org/10.1002/hrm.70099',
        theme: 'Future of work',
        title: 'The Alignment Paradox: A Theory of AI-Driven Misalignment in HR Systems',
        venue: 'Human Resource Management',
        year: 2026,
    },
    {
        authors: 'Patel, P. C., Rofcanin, Y., Kamasak, R. & Belitski, M.',
        href: 'https://doi.org/10.1111/1748-8583.70053',
        theme: 'Future of work',
        title: 'Visibility by Design: How HRM Architectural Choices Shape Workplace Relationships in Digitally Surveilled Environments',
        venue: 'Human Resource Management Journal',
        year: 2026,
    },
    {
        authors: 'Patel, P. C., Rofcanin, Y., Kamasak, R. & Belitski, M.',
        href: 'https://doi.org/10.1111/joop.70149',
        theme: 'Future of work',
        title: 'Well-being labour: How surveillance architecture converts organizational well-being programmes into a source of harm',
        venue: 'Journal of Occupational and Organizational Psychology',
        year: 2026,
    },
    {
        authors:
            'Schilpzand, P., Nerona, R., Li, Y., Restubog, S. L. D. & Rofcanin, Y.',
        href: 'https://doi.org/10.1016/j.leaqua.2025.101930',
        theme: 'Proactive work & leadership',
        title: 'Leadership in Layers: An Integrative Review on Skip-level Leadership and an Agenda for Future Research',
        venue: 'The Leadership Quarterly',
        year: 2026,
    },
    {
        authors:
            'Usman, M., Garavan, T., Rofcanin, Y., Akhtar, M. W. & Wang, S.',
        href: 'https://doi.org/10.1080/09585192.2026.2626341',
        theme: 'Proactive work & leadership',
        title: 'Responsible Leadership and Front-Line Employees’ Career Commitment: The Roles of Status Striving and Perceptions of Developmental HRM Practices',
        venue: 'The International Journal of Human Resource Management',
        year: 2026,
    },
    {
        authors: 'Rofcanin, Y. & Budhwar, P.',
        href: 'https://doi.org/10.1111/1748-8583.70011',
        theme: 'Future of work',
        title: 'Reinvigorating the Micro Foundations of Human Resource Management (HRM): A Narrative Review',
        venue: 'Human Resource Management Journal · Editorial',
        year: 2026,
    },
    {
        authors: 'Rofcanin, Y., Laker, B., Ogbonnaya, C. & Kamasak, R.',
        href: 'https://doi.org/10.63383/GqvN6120',
        theme: 'Proactive work & leadership',
        title: 'What It Takes to Lead Your Team Through Turbulence',
        venue: 'MIT Sloan Management Review',
        year: 2025,
    },
]

export interface PublicationFilter {
    query: string
    theme: string
    year: string
}

export function countLabel(count: number): string {
    return `${String(count)} selected record${count === 1 ? '' : 's'}`
}

export function matches(
    record: { text: string; theme: string; year: string },
    filter: PublicationFilter
): boolean {
    const query = normalize(filter.query.trim())

    return (
        (!query || record.text.includes(query)) &&
        (!filter.year || record.year === filter.year) &&
        (!filter.theme || record.theme === filter.theme)
    )
}

export function searchText(publication: Publication): string {
    return normalize(
        [
            publication.title,
            publication.authors,
            publication.venue,
            publication.theme,
            String(publication.year),
        ].join(' ')
    )
}

function normalize(text: string): string {
    return text.toLowerCase().normalize('NFD').replaceAll(/\p{M}/gu, '')
}
