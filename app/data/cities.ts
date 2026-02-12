export interface City {
    slug: string;
    name: string;
    country: string;
    region: string;
    description: string;
    economicFocus: string[];
    population: string;
}

export const cities: City[] = [
    /* ═══════════════════════════════════════════
       Kenya
       ═══════════════════════════════════════════ */
    {
        slug: 'nairobi',
        name: 'Nairobi',
        country: 'Kenya',
        region: 'Central',
        description: 'Kenya\'s capital and largest city — the tech and business hub of East Africa.',
        economicFocus: ['Tech startups', 'Finance', 'Real estate', 'E-commerce'],
        population: '6M+',
    },
    {
        slug: 'mombasa',
        name: 'Mombasa',
        country: 'Kenya',
        region: 'Coast',
        description: 'Kenya\'s coastal hub with a thriving tourism, logistics, and trade economy.',
        economicFocus: ['Tourism', 'Logistics', 'Port trade', 'Hospitality'],
        population: '1.5M+',
    },
    {
        slug: 'nakuru',
        name: 'Nakuru',
        country: 'Kenya',
        region: 'Central Rift',
        description: 'A rapidly growing business center in the heart of the Rift Valley.',
        economicFocus: ['Agriculture', 'Manufacturing', 'Retail', 'Education'],
        population: '570K+',
    },
    {
        slug: 'kisumu',
        name: 'Kisumu',
        country: 'Kenya',
        region: 'Western',
        description: 'Western Kenya\'s main commercial hub on the shores of Lake Victoria.',
        economicFocus: ['Fishing', 'Agriculture', 'Healthcare', 'Trade'],
        population: '440K+',
    },
    {
        slug: 'eldoret',
        name: 'Eldoret',
        country: 'Kenya',
        region: 'North Rift',
        description: 'The athletic capital of Kenya with a growing tech and agri-business scene.',
        economicFocus: ['Athletics', 'Agriculture', 'Sports tech', 'Education'],
        population: '500K+',
    },
    {
        slug: 'thika',
        name: 'Thika',
        country: 'Kenya',
        region: 'Central',
        description: 'An industrial satellite of Nairobi with a booming manufacturing sector.',
        economicFocus: ['Manufacturing', 'Industrial', 'Agro-processing', 'Retail'],
        population: '350K+',
    },
    {
        slug: 'ruiru',
        name: 'Ruiru',
        country: 'Kenya',
        region: 'Central',
        description: 'One of Kenya\'s fastest-growing towns in the Nairobi metro area.',
        economicFocus: ['Real estate', 'Retail', 'SMEs', 'Tech'],
        population: '400K+',
    },

    /* ═══════════════════════════════════════════
       Uganda
       ═══════════════════════════════════════════ */
    {
        slug: 'kampala',
        name: 'Kampala',
        country: 'Uganda',
        region: 'Central',
        description: 'Uganda\'s capital and economic powerhouse — a fast-growing tech and startup ecosystem.',
        economicFocus: ['Tech startups', 'Agriculture', 'Finance', 'Tourism'],
        population: '3.5M+',
    },
    {
        slug: 'entebbe',
        name: 'Entebbe',
        country: 'Uganda',
        region: 'Central',
        description: 'Uganda\'s gateway city, home to the international airport and growing business community.',
        economicFocus: ['Aviation', 'Tourism', 'Hospitality', 'Government'],
        population: '100K+',
    },

    /* ═══════════════════════════════════════════
       Somalia
       ═══════════════════════════════════════════ */
    {
        slug: 'mogadishu',
        name: 'Mogadishu',
        country: 'Somalia',
        region: 'Banadir',
        description: 'Somalia\'s capital and largest city — rapidly rebuilding with a booming private sector.',
        economicFocus: ['Telecoms', 'Trade', 'Real estate', 'Port logistics'],
        population: '2.5M+',
    },
    {
        slug: 'hargeisa',
        name: 'Hargeisa',
        country: 'Somalia',
        region: 'Somaliland',
        description: 'The commercial capital of Somaliland with a vibrant trade and fintech sector.',
        economicFocus: ['Trade', 'Livestock', 'Mobile money', 'Remittances'],
        population: '1.2M+',
    },

    /* ═══════════════════════════════════════════
       South Africa
       ═══════════════════════════════════════════ */
    {
        slug: 'johannesburg',
        name: 'Johannesburg',
        country: 'South Africa',
        region: 'Gauteng',
        description: 'Africa\'s financial capital — home to the continent\'s largest stock exchange and tech hub.',
        economicFocus: ['Finance', 'Mining', 'Tech', 'Media'],
        population: '6M+',
    },
    {
        slug: 'cape-town',
        name: 'Cape Town',
        country: 'South Africa',
        region: 'Western Cape',
        description: 'A global tech destination and Africa\'s premier design, creative, and startup city.',
        economicFocus: ['Tech startups', 'Tourism', 'Film & media', 'Wine & agriculture'],
        population: '4.7M+',
    },
    {
        slug: 'durban',
        name: 'Durban',
        country: 'South Africa',
        region: 'KwaZulu-Natal',
        description: 'South Africa\'s busiest port city with a thriving manufacturing and logistics economy.',
        economicFocus: ['Shipping', 'Manufacturing', 'Tourism', 'Sugar & agriculture'],
        population: '3.7M+',
    },

    /* ═══════════════════════════════════════════
       Egypt
       ═══════════════════════════════════════════ */
    {
        slug: 'cairo',
        name: 'Cairo',
        country: 'Egypt',
        region: 'Greater Cairo',
        description: 'Africa\'s largest city and Egypt\'s economic engine — a mega-market for digital services.',
        economicFocus: ['Finance', 'Tech', 'Tourism', 'Manufacturing'],
        population: '22M+',
    },
    {
        slug: 'alexandria',
        name: 'Alexandria',
        country: 'Egypt',
        region: 'Mediterranean Coast',
        description: 'Egypt\'s second city and Mediterranean trade hub with a growing digital economy.',
        economicFocus: ['Trade', 'Shipping', 'Petrochemicals', 'Tourism'],
        population: '5.5M+',
    },

    /* ═══════════════════════════════════════════
       Morocco
       ═══════════════════════════════════════════ */
    {
        slug: 'casablanca',
        name: 'Casablanca',
        country: 'Morocco',
        region: 'Casablanca-Settat',
        description: 'Morocco\'s economic capital and gateway to Africa — home to the Casablanca Finance City.',
        economicFocus: ['Finance', 'Manufacturing', 'Tech', 'Logistics'],
        population: '3.7M+',
    },
    {
        slug: 'marrakesh',
        name: 'Marrakesh',
        country: 'Morocco',
        region: 'Marrakesh-Safi',
        description: 'A world-famous tourism and cultural hub with a growing digital and creative economy.',
        economicFocus: ['Tourism', 'Hospitality', 'Crafts & design', 'Real estate'],
        population: '1M+',
    },

    /* ═══════════════════════════════════════════
       Saudi Arabia
       ═══════════════════════════════════════════ */
    {
        slug: 'riyadh',
        name: 'Riyadh',
        country: 'Saudi Arabia',
        region: 'Riyadh Province',
        description: 'Saudi Arabia\'s capital and Vision 2030 epicenter — massive digital transformation underway.',
        economicFocus: ['Government', 'Finance', 'Tech', 'Oil & energy'],
        population: '7.6M+',
    },
    {
        slug: 'jeddah',
        name: 'Jeddah',
        country: 'Saudi Arabia',
        region: 'Makkah Province',
        description: 'Saudi Arabia\'s commercial capital and Red Sea gateway with a booming private sector.',
        economicFocus: ['Trade', 'Shipping', 'Real estate', 'Tourism'],
        population: '4.7M+',
    },
    {
        slug: 'dammam',
        name: 'Dammam',
        country: 'Saudi Arabia',
        region: 'Eastern Province',
        description: 'The hub of Saudi Arabia\'s oil industry with a rapidly diversifying economy.',
        economicFocus: ['Oil & gas', 'Petrochemicals', 'Manufacturing', 'Tech'],
        population: '1.2M+',
    },
];

export const citySlugs = cities.map(c => c.slug);

export function getCityBySlug(slug: string): City | undefined {
    return cities.find(c => c.slug === slug);
}
