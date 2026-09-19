export interface CityFAQ {
    question: string;
    answer: string;
}

export interface City {
    slug: string;
    name: string;
    country: string;
    region: string;
    description: string;
    economicFocus: string[];
    population: string;
    /** 150+ words unique to this city's market — required for every city page */
    intro: string;
    /** Specific local proof point, or empty string if absent */
    localProof: string;
    /** At least 2 FAQs unique to this city */
    faqs: CityFAQ[];
}

export const cities: City[] = [
    {
        slug: 'nairobi',
        name: 'Nairobi',
        country: 'Kenya',
        region: 'Central',
        description: 'Kenya\'s capital and largest city — the tech and business hub of East Africa.',
        economicFocus: ['Tech startups', 'Finance', 'Real estate', 'E-commerce'],
        population: '6M+',
        intro: '{{TODO: HEZRON — unique 150+ word intro about serving the Nairobi market. Cover the city\'s position as Silicon Savannah, the density of tech startups in Westlands/Kilimani, the M-Pesa-first economy, why businesses here need modern digital infrastructure, and what makes your approach different for Nairobi specifically.}}',
        localProof: '{{TODO: HEZRON — specific proof of work delivered for Nairobi-based clients, e.g. "We built [client]\'s M-Pesa checkout which processes X transactions daily." If no nameable client, leave this empty string.}}',
        faqs: [
            {
                question: '{{TODO: HEZRON — unique FAQ question about your Nairobi services, e.g. "Do you offer in-person consultations in Nairobi?"}}',
                answer: '{{TODO: HEZRON — answer}}',
            },
            {
                question: '{{TODO: HEZRON — second unique FAQ for Nairobi, e.g. "Which Nairobi areas do you serve?"}}',
                answer: '{{TODO: HEZRON — answer}}',
            },
        ],
    },
    {
        slug: 'mombasa',
        name: 'Mombasa',
        country: 'Kenya',
        region: 'Coast',
        description: 'Kenya\'s coastal hub with a thriving tourism, logistics, and trade economy.',
        economicFocus: ['Tourism', 'Logistics', 'Port trade', 'Hospitality'],
        population: '1.5M+',
        intro: '{{TODO: HEZRON — unique 150+ word intro about serving the Mombasa market. Cover the port economy, tourism industry digitisation, challenges of coastal 3G connectivity, hospitality tech needs, and what makes your approach relevant to Mombasa businesses specifically.}}',
        localProof: '{{TODO: HEZRON — specific proof of work delivered for Mombasa-based clients. If none, leave empty string.}}',
        faqs: [
            {
                question: '{{TODO: HEZRON — unique FAQ question about your Mombasa services, e.g. "Can you build websites that work well on Mombasa\'s mobile networks?"}}',
                answer: '{{TODO: HEZRON — answer}}',
            },
            {
                question: '{{TODO: HEZRON — second unique FAQ for Mombasa, e.g. "Do you work with tourism and hospitality businesses in Mombasa?"}}',
                answer: '{{TODO: HEZRON — answer}}',
            },
        ],
    },
    {
        slug: 'kisumu',
        name: 'Kisumu',
        country: 'Kenya',
        region: 'Western',
        description: 'Western Kenya\'s main commercial hub on the shores of Lake Victoria.',
        economicFocus: ['Fishing', 'Agriculture', 'Healthcare', 'Trade'],
        population: '440K+',
        intro: '{{TODO: HEZRON — unique 150+ word intro about serving the Kisumu market. Cover the Lake Victoria economy, agricultural trade, healthcare sector, cross-border trade with Uganda, and what specific digital solutions Kisumu businesses need.}}',
        localProof: '{{TODO: HEZRON — specific proof of work delivered for Kisumu-based clients. If none, leave empty string.}}',
        faqs: [
            {
                question: '{{TODO: HEZRON — unique FAQ question about your Kisumu services, e.g. "Can you build platforms for agricultural businesses in Western Kenya?"}}',
                answer: '{{TODO: HEZRON — answer}}',
            },
            {
                question: '{{TODO: HEZRON — second unique FAQ for Kisumu}}',
                answer: '{{TODO: HEZRON — answer}}',
            },
        ],
    },
    {
        slug: 'kampala',
        name: 'Kampala',
        country: 'Uganda',
        region: 'Central',
        description: 'Uganda\'s capital and economic powerhouse — a fast-growing tech and startup ecosystem.',
        economicFocus: ['Tech startups', 'Agriculture', 'Finance', 'Tourism'],
        population: '3.5M+',
        intro: '{{TODO: HEZRON — unique 150+ word intro about serving the Kampala market. Cover Uganda\'s tech ecosystem, mobile money landscape (MTN MoMo, Airtel Money), cross-border business with Kenya, and what makes your approach relevant to Ugandan businesses specifically.}}',
        localProof: '{{TODO: HEZRON — specific proof of work delivered for Kampala-based clients. If none, leave empty string.}}',
        faqs: [
            {
                question: '{{TODO: HEZRON — unique FAQ question about your Kampala services, e.g. "Do you integrate MTN Mobile Money and Airtel Money for Ugandan clients?"}}',
                answer: '{{TODO: HEZRON — answer}}',
            },
            {
                question: '{{TODO: HEZRON — second unique FAQ for Kampala}}',
                answer: '{{TODO: HEZRON — answer}}',
            },
        ],
    },
];

export const citySlugs = cities.map(c => c.slug);

export function getCityBySlug(slug: string): City | undefined {
    return cities.find(c => c.slug === slug);
}


