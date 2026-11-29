export interface PublicationGroup {
    intro: string
    publications: Publication[]
    title: string
}

interface Publication {
    details: string
    href: string
    title: string
}

export const publicationGroups: PublicationGroup[] = [
    {
        intro: 'I explore and address questions on how work-family enrichment is achieved, how employees can avoid conflict and what are best possible solutions to ensure motivated employees across domains. Our research develops interesting concepts such as “family crafting”, “integration”, “segmentation” and “relational crafting”.',
        publications: [
            {
                details:
                    'Jakob Stollberger, Mireia Las Heras, Yasin Rofcanin, Maria Jose Bosch Kreis – Journal of Vocational Behavior – February 2019',
                href: 'https://www.sciencedirect.com/science/article/pii/S0001879119300375',
                title: 'Serving followers and family? A trickle-down model of how servant leadership shapes employee work performance',
            },
            {
                details:
                    'Yasin Rofcanin, Mireia Las Heras , Arnold B Bakker – Journal of occupational Health Psychology – April 2016',
                href: 'https://pubmed.ncbi.nlm.nih.gov/27101338/',
                title: 'Family supportive supervisor behaviors and organizational culture: Effects on work engagement and performance',
            },
        ],
        title: 'Work - Family Boundary Management',
    },
    {
        intro: 'How can employees be proactive? What is the role of managers and organizations? Are proactive work behaviours good or bad? In my recent papers, I develop and implement these ideas.',
        publications: [
            {
                details:
                    'Yasin Rofcanin, Arnold Bakker, Aykut Berber, Ismail Golgeci, Mireia Las Heras – Human Relations – April 2019',
                href: 'https://journals.sagepub.com/doi/10.1177/0018726718779121',
                title: 'Relational job crafting: Exploring the role of employee motives with a weekly diary study',
            },
            {
                details:
                    'Ciara M. Kelly, Yasin Rofcanin, Mireia Las Heras, Chidiebere Ogbonnaya, Elise Marescaux, María José Bosch – Journal of Vocational Behavior – April 2020',
                href: 'https://www.sciencedirect.com/science/article/pii/S0001879119301472',
                title: 'Seeking an “i-deal” balance: Schedule-flexibility i-deals as mediating mechanisms between supervisor emotional support and employee work and home performance',
            },
            {
                details:
                    'Yasin Rofcanin, Mireia Las Heras, P. Matthijs Bal, Jakob Stollberger – Journal of Organisational Behaivour – October 2017',
                href: 'https://researchportal.bath.ac.uk/en/publications/how-do-flexibility-i-deals-relate-to-work-performance-exploring-t',
                title: 'How do flexibility i-deals relate to work performance? Exploring the roles of family performance and organizational context',
            },
        ],
        title: 'Proactive Work Behaviours',
    },
    {
        intro: 'Every employee is unique and has certain work needs and preferences. I develop and explore the idea of differentiating human resource practices for organizations.',
        publications: [
            {
                details:
                    'Yasin Rofcanin, Aykut Berber, Elise Marescaux, Matthjis Bal, Farooq Mughal, Mine Afacan Findikli – Human Resource Management Journal – December 2018',
                href: 'https://psycnet.apa.org/record/2017-24675-001',
                title: 'How do flexibility i‐deals relate to work performance? Exploring the roles of family performance and organizational context.',
            },
            {
                details:
                    'Elise Marescaux, Yasin Rofcanin, Mireia Las Heras – Academy of Management Best Paper Proceedings – July 2018',
                href: 'https://journals.aom.org/doi/10.5465/AMBPP.2018.38',
                title: 'Seeing Eye to Eye on Family Supportive Supervisor Behaviors: The Impact on Employee Outcomes',
            },
        ],
        title: 'Individualization of HRM Practices',
    },
]
