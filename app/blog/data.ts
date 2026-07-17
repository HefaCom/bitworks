export interface BlogPost {
    id: number;
    slug: string;
    title: string;
    excerpt: string;
    content: string;
    author: {
        name: string;
        bio: string;
        avatar: string;
        social: {
            twitter: string;
            linkedin: string;
            github: string;
        };
    };
    date: string;
    readTime: string;
    views: number;
    category: string;
    categoryImage: string; // New field for the hero
    tags: string[];
    image: string; // Used for related cards
    accentColors: { top: string; bottom: string }; // For related cards
    featured: boolean;
    seo: {
        title: string;
        description: string;
        keywords: string[];
    };
    relatedPosts: number[];
}

// Category Image Mapping for the Hero Section
export const categoryImages: Record<string, string> = {
    'Insights': '/images/blog_hero/insights.png',
    'Tips': '/images/blog_hero/tips.png',
    'Insight': '/images/blog_hero/insights.png',
    'Development': '/images/blog_hero/development.png',
    'AI & ML': '/images/blog_hero/ai_ml.png',
    'Success Stories': '/images/blog_hero/success.png',
    'Newsletter': '/images/blog_hero/newsletter.png'
};

export const blogPosts: BlogPost[] = [
    {
        id: 1,
        slug: 'future-ecommerce-kenya-trends-opportunities',
        title: 'The Future of E-commerce: Emerging Trends to Watch',
        excerpt: 'Technological advancements, data analytics, and industry disruptions navigating the evolving landscape...',
        content: `
      <h2>Tracking Emerging Digital Trends</h2>
      <p>The pace of technological advancement is accelerating rapidly. For businesses to thrive in the modern era, understanding these shifts is no longer optional—it's imperative.</p>
      
      <h3>1. Hyper-Personalization through Data</h3>
      <p>Modern consumers expect experiences tailored specifically to their needs. With advancements in big data and AI, platforms can dynamically adjust content, recommendations, and pricing in real-time based on user behaviors.</p>
      
      <h3>2. Omnichannel Integration</h3>
      <p>The boundary between physical and digital worlds continues to blur. Strategies that unify touchpoints—from mobile apps to in-store kiosks—are seeing massive gains in customer retention.</p>
      
      <h2>Preparing for Disruption</h2>
      <p>Companies that build agile architectures—favoring microservices and cloud-native deployments—are far better positioned to adapt to sudden market changes compared to those relying on legacy monolithic systems.</p>
    `,
        author: {
            name: 'John Mwangi',
            bio: 'Digital Strategy Consultant with a passion for emerging technologies.',
            avatar: 'JM',
            social: {
                twitter: '#',
                linkedin: '#',
                github: '#'
            }
        },
        date: 'October 18, 2023',
        readTime: '7 min read',
        views: 1250,
        category: 'Insights',
        categoryImage: categoryImages['Insights'],
        tags: ['E-commerce', 'Digital Trends', 'Analytics'],
        image: 'https://placehold.co/400x250.png',
        accentColors: { top: '#0047AB', bottom: '#FF6B6B' },
        featured: true,
        seo: {
            title: 'Trends to Watch | BitWorks',
            description: 'Discover emerging digital trends.',
            keywords: ['trends', 'e-commerce']
        },
        relatedPosts: [2, 3, 4]
    },
    {
        id: 2,
        slug: 'mental-health-matters-strategies',
        title: 'Mental Health Matters: Strategies for Employee Well-Being',
        excerpt: 'Addressing stress, burnout, and mental Health in the workplace. A holistic approach to support employee...',
        content: `
      <h2>The Importance of Well-being in Tech</h2>
      <p>The tech industry is known for its fast pace and high pressure. Addressing mental health is critical for sustaining a productive and innovative team.</p>
      
      <h3>Burnout Prevention</h3>
      <p>Implementing strict boundaries for communication after hours, encouraging regular disconnected breaks, and providing resources for mental health support can drastically reduce burnout rates.</p>
    `,
        author: {
            name: 'Sarah Wanjiku',
            bio: 'HR & Culture Specialist focusing on modern workplace environments.',
            avatar: 'SW',
            social: {
                twitter: '#',
                linkedin: '#',
                github: '#'
            }
        },
        date: 'October 18, 2023',
        readTime: '7 min read',
        views: 800,
        category: 'Tips',
        categoryImage: categoryImages['Tips'],
        tags: ['Workplace', 'Culture', 'Mental Health'],
        image: 'https://placehold.co/400x250.png',
        accentColors: { top: '#00C896', bottom: '#0047AB' },
        featured: true,
        seo: {
            title: 'Employee Well-being | BitWorks',
            description: 'Strategies for workplace mental health.',
            keywords: ['workplace', 'well-being']
        },
        relatedPosts: [1, 3]
    },
    {
        id: 3,
        slug: 'creating-safety-culture-leadership-insights',
        title: 'Creating a Safety Culture: Leadership Insights',
        excerpt: 'Empowering your team to prioritize safety every day, leadership strategies, training, and cultivating...',
        content: `
      <h2>Leadership in Safety and Security</h2>
      <p>In digital operations, safety often translates to cybersecurity and data integrity. Cultivating a culture where every team member feels responsible for digital hygiene is crucial.</p>
      <p>Training and empowering staff to recognize phishing attempts, use secure passwords, and follow deployment best practices drastically reduces organizational risk.</p>
    `,
        author: {
            name: 'David Kimani',
            bio: 'Security Infrastructure Lead with 10 years experience.',
            avatar: 'DK',
            social: {
                twitter: '#',
                linkedin: '#',
                github: '#'
            }
        },
        date: 'October 18, 2023',
        readTime: '7 min read',
        views: 1120,
        category: 'Insight',
        categoryImage: categoryImages['Insight'],
        tags: ['Leadership', 'Security', 'Culture'],
        image: 'https://placehold.co/400x250.png',
        accentColors: { top: '#FF6B6B', bottom: '#8A2BE2' },
        featured: false,
        seo: {
            title: 'Culture of Safety | BitWorks',
            description: 'Building a secure digital culture.',
            keywords: ['culture', 'security']
        },
        relatedPosts: [1, 5]
    },
    {
        id: 4,
        slug: 'building-mobile-first-websites-best-practices',
        title: 'Building Mobile-First Websites: Best Practices',
        excerpt: 'With 80% of users accessing the internet via mobile, learn the essential practices for mobile-first design.',
        content: `
      <h2>The Mobile imperative</h2>
      <p>Designing for the smallest screen first forces prioritization of content and functionality. It ensures the core value proposition is immediately evident without clutter.</p>
      
      <h3>Performance is Design</h3>
      <p>A beautiful mobile site that takes 10 seconds to load represents poor design. Optimize images, minify scripts, and leverage edge caching.</p>
    `,
        author: {
            name: 'Grace Akinyi',
            bio: 'Lead Frontend Engineer.',
            avatar: 'GA',
            social: {
                twitter: '#',
                linkedin: '#',
                github: '#'
            }
        },
        date: 'October 15, 2023',
        readTime: '6 min read',
        views: 1500,
        category: 'Development',
        categoryImage: categoryImages['Development'],
        tags: ['Mobile-First', 'Web Design', 'UX'],
        image: 'https://placehold.co/400x250.png',
        accentColors: { top: '#FF6B6B', bottom: '#FFD700' },
        featured: false,
        seo: {
            title: 'Mobile-First Design | BitWorks',
            description: 'Essential practices for mobile web.',
            keywords: ['mobile-first', 'web design']
        },
        relatedPosts: [1, 5]
    },
    {
        id: 5,
        slug: 'ai-machine-learning-business',
        title: 'AI and Machine Learning in Modern Businesses',
        excerpt: 'How artificial intelligence and machine learning are transforming businesses across the globe.',
        content: `
      <h2>Practical AI Applications</h2>
      <p>From automating customer support with sophisticated LLMs to predicting inventory shortages based on seasonal data, AI is no longer just theoretical—it's highly practical.</p>
      
      <h3>Starting Small</h3>
      <p>Businesses don't need a dedicated AI lab to benefit. Leveraging existing SaaS tools that integrate AI features into existing workflows is often the most cost-effective first step.</p>
    `,
        author: {
            name: 'David Kimani',
            bio: 'Machine Learning Specialist.',
            avatar: 'DK',
            social: {
                twitter: '#',
                linkedin: '#',
                github: '#'
            }
        },
        date: 'October 10, 2023',
        readTime: '9 min read',
        views: 2200,
        category: 'AI & ML',
        categoryImage: categoryImages['AI & ML'],
        tags: ['AI', 'Machine Learning', 'Automation'],
        image: 'https://placehold.co/400x250.png',
        accentColors: { top: '#0047AB', bottom: '#00C896' },
        featured: false,
        seo: {
            title: 'AI in Business | BitWorks',
            description: 'Transforming companies with AI.',
            keywords: ['AI', 'machine learning']
        },
        relatedPosts: [1, 4]
    },
    {
        id: 6,
        slug: 'startup-funding-digital-solutions-attract-investors',
        title: 'Startup Funding: Digital Solutions That Attract Investors',
        excerpt: 'Learn about the digital solutions and technologies that are attracting investors to modern startups.',
        content: `
      <h2>Technical Debt vs Speed to Market</h2>
      <p>Investors look for a robust technological foundation that can scale. While moving fast is important, accumulating unmanageable technical debt early on can be a major red flag during due diligence.</p>
      
      <h3>Data Security and Compliance</h3>
      <p>Startups that prioritize SOC2 compliance and GDPR alignment from day one command higher valuations because they present lower operational risk.</p>
    `,
        author: {
            name: 'John Mwangi',
            bio: 'Startup Tech Advisor.',
            avatar: 'JM',
            social: {
                twitter: '#',
                linkedin: '#',
                github: '#'
            }
        },
        date: 'October 5, 2023',
        readTime: '5 min read',
        views: 950,
        category: 'Success Stories',
        categoryImage: categoryImages['Success Stories'],
        tags: ['Startups', 'Technology', 'Funding'],
        image: 'https://placehold.co/400x250.png',
        accentColors: { top: '#FFD700', bottom: '#FF6B6B' },
        featured: false,
        seo: {
            title: 'Startup Tech | BitWorks',
            description: 'Digital solutions for startups.',
            keywords: ['startups', 'funding', 'tech']
        },
        relatedPosts: [1, 3]
    }
];
