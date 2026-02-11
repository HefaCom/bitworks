export interface City {
    slug: string;
    name: string;
    region: string;
    description: string;
    economicFocus: string[];
    population: string;
}

export const cities: City[] = [
    {
        slug: 'nairobi',
        name: 'Nairobi',
        region: 'Central',
        description: 'Kenya\'s capital and largest city — the tech and business hub of East Africa.',
        economicFocus: ['Tech startups', 'Finance', 'Real estate', 'E-commerce'],
        population: '6M+',
    },
    {
        slug: 'mombasa',
        name: 'Mombasa',
        region: 'Coast',
        description: 'Kenya\'s coastal hub with a thriving tourism, logistics, and trade economy.',
        economicFocus: ['Tourism', 'Logistics', 'Port trade', 'Hospitality'],
        population: '1.5M+',
    },
    {
        slug: 'nakuru',
        name: 'Nakuru',
        region: 'Central Rift',
        description: 'A rapidly growing business center in the heart of the Rift Valley.',
        economicFocus: ['Agriculture', 'Manufacturing', 'Retail', 'Education'],
        population: '570K+',
    },
    {
        slug: 'kisumu',
        name: 'Kisumu',
        region: 'Western',
        description: 'Western Kenya\'s main commercial hub on the shores of Lake Victoria.',
        economicFocus: ['Fishing', 'Agriculture', 'Healthcare', 'Trade'],
        population: '440K+',
    },
    {
        slug: 'eldoret',
        name: 'Eldoret',
        region: 'North Rift',
        description: 'The athletic capital of Kenya with a growing tech and agri-business scene.',
        economicFocus: ['Athletics', 'Agriculture', 'Sports tech', 'Education'],
        population: '500K+',
    },
    {
        slug: 'thika',
        name: 'Thika',
        region: 'Central',
        description: 'An industrial satellite of Nairobi with a booming manufacturing sector.',
        economicFocus: ['Manufacturing', 'Industrial', 'Agro-processing', 'Retail'],
        population: '350K+',
    },
    {
        slug: 'ruiru',
        name: 'Ruiru',
        region: 'Central',
        description: 'One of Kenya\'s fastest-growing towns in the Nairobi metro area.',
        economicFocus: ['Real estate', 'Retail', 'SMEs', 'Tech'],
        population: '400K+',
    },
];

export const citySlugs = cities.map(c => c.slug);

export function getCityBySlug(slug: string): City | undefined {
    return cities.find(c => c.slug === slug);
}
