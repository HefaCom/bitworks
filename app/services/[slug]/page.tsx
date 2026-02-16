import { motion } from 'framer-motion';
import Navigation from '../../components/Navigation';
import Footer from '../../components/Footer';
import ServicePageClient from './ServicePageClient';
import {
  Globe,
  Smartphone,
  BarChart3,
  Users,
  Zap,
  CheckCircle,
  ArrowRight,
  Clock,
  DollarSign,
  Star,
  Phone,
  Mail,
  Calendar,
  Code,
  Database,
  Cloud,
  Shield,
  Search,
  Target,
  TrendingUp
} from 'lucide-react';
import Link from 'next/link';
import { notFound } from 'next/navigation';

interface Service {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  icon: React.ReactNode;
  features: string[];
  technologies: string[];
  color: string;
  bgColor: string;
  pricing: {
    basic: {
      name: string;
      price: string;
      features: string[];
    };
    professional: {
      name: string;
      price: string;
      features: string[];
      popular: boolean;
    };
    enterprise: {
      name: string;
      price: string;
      features: string[];
    };
  };
  process: {
    step: string;
    title: string;
    description: string;
    icon: React.ReactNode;
  }[];
  faqs: {
    question: string;
    answer: string;
  }[];
  seo: {
    title: string;
    description: string;
    keywords: string[];
  };
  subServices?: {
    id: string;
    title: string;
    description: string;
    icon: React.ReactNode;
  }[];
}

const services: Service[] = [
  {
    id: 'web-mobile-development',
    title: 'Web & Mobile Development',
    description: 'Build modern, high-performance websites and mobile apps with seamless M-Pesa, PayPal, and card integrations. We design for conversion and scalability.',
    longDescription: 'Transform your business with cutting-edge web and mobile applications designed specifically for the Kenyan market. Our development team specializes in creating responsive, fast-loading websites and mobile apps that integrate seamlessly with local payment systems like M-Pesa, while ensuring optimal performance across all devices.',
    icon: <Globe className="w-12 h-12" />,
    features: [
      'Responsive design for all devices',
      'M-Pesa and payment integrations',
      'SEO optimized for local search',
      'Fast loading and performance',
      'Scalable architecture',
      'Progressive Web Apps (PWA)',
      'iOS and Android development',
      'Custom web applications',
      'E-commerce solutions',
      'Content management systems',
      'API development and integration',
      'Third-party service integrations'
    ],
    technologies: ['React', 'Next.js', 'React Native', 'Node.js', 'TypeScript', 'Tailwind CSS', 'MongoDB', 'PostgreSQL', 'AWS', 'Vercel'],
    color: 'from-blue-500 to-blue-600',
    bgColor: 'bg-blue-50',
    subServices: [
      {
        id: 'web-development',
        title: 'Web Development',
        description: 'Custom, high-performance websites and web applications built with Next.js and React.',
        icon: <Globe className="w-8 h-8" />
      },
      {
        id: 'mobile-app-development',
        title: 'Mobile App Development',
        description: 'Native and cross-platform mobile apps for iOS and Android using React Native.',
        icon: <Smartphone className="w-8 h-8" />
      }
    ],
    pricing: {
      basic: {
        name: 'Starter',
        price: 'KSh 150,000',
        features: [
          '5-page responsive website',
          'Mobile optimization',
          'Basic SEO setup',
          'Contact form integration',
          '3 months support'
        ]
      },
      professional: {
        name: 'Professional',
        price: 'KSh 350,000',
        features: [
          '10-page responsive website',
          'Mobile app (iOS/Android)',
          'M-Pesa integration',
          'Advanced SEO optimization',
          'Admin dashboard',
          '6 months support',
          'Performance optimization'
        ],
        popular: true
      },
      enterprise: {
        name: 'Enterprise',
        price: 'Custom',
        features: [
          'Unlimited pages',
          'Custom mobile app',
          'Multiple payment integrations',
          'Advanced analytics',
          'Custom features',
          '12 months support',
          'Dedicated project manager'
        ]
      }
    },
    process: [
      {
        step: '01',
        title: 'Discovery & Planning',
        description: 'We analyze your business requirements, target audience, and technical needs to create a comprehensive project plan.',
        icon: <Code className="w-8 h-8" />
      },
      {
        step: '02',
        title: 'Design & Prototyping',
        description: 'Our designers create wireframes, mockups, and interactive prototypes to visualize your solution.',
        icon: <Database className="w-8 h-8" />
      },
      {
        step: '03',
        title: 'Development & Testing',
        description: 'We build your application using modern technologies with rigorous testing at every step.',
        icon: <Cloud className="w-8 h-8" />
      },
      {
        step: '04',
        title: 'Deployment & Support',
        description: 'We launch your solution and provide ongoing support to ensure optimal performance.',
        icon: <Shield className="w-8 h-8" />
      }
    ],
    faqs: [
      {
        question: 'How long does it take to develop a website?',
        answer: 'A typical website takes 4-8 weeks depending on complexity. Mobile apps usually take 8-12 weeks. We provide detailed timelines during the planning phase.'
      },
      {
        question: 'Do you provide ongoing maintenance?',
        answer: 'Yes, we offer maintenance packages starting from KSh 25,000/month including updates, security patches, and technical support.'
      },
      {
        question: 'Can you integrate M-Pesa payments?',
        answer: 'Absolutely! We have extensive experience with M-Pesa integration and can set up both STK Push and C2B payment methods.'
      },
      {
        question: 'Do you work with existing systems?',
        answer: 'Yes, we can integrate with your existing CRM, ERP, or other business systems through APIs and custom integrations.'
      }
    ],
    seo: {
      title: 'Web & Mobile Development Services Kenya | BitWorks',
      description: 'Professional web and mobile app development services in Kenya. Custom websites, mobile apps, M-Pesa integration, and e-commerce solutions. Get a free quote today!',
      keywords: ['web development Kenya', 'mobile app development Kenya', 'M-Pesa integration', 'e-commerce Kenya', 'website design Nairobi', 'React development Kenya']
    }
  },
  {
    id: 'web-development',
    title: 'Web Development',
    description: 'Create impactful, responsive websites and web applications tailored to your business needs.',
    longDescription: 'Our web development service focuses on building fast, secure, and SEO-friendly websites using the latest technologies like Next.js and React. Whether you need a corporate website, an e-commerce platform, or a custom web application, we deliver solutions that drive growth and user engagement.',
    icon: <Globe className="w-12 h-12" />,
    features: [
      'Custom React/Next.js Development',
      'Responsive & Mobile-First Design',
      'SEO Optimization & Performance Tuning',
      'E-commerce & M-Pesa Integration',
      'CMS Development (Sanity, Strapi)',
      'API Integration & Development',
      'Progressive Web Apps (PWA)',
      'Website Maintenance & Support'
    ],
    technologies: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Node.js', 'PostgreSQL'],
    color: 'from-cyan-500 to-blue-500',
    bgColor: 'bg-cyan-50',
    pricing: {
      basic: {
        name: 'Business Website',
        price: 'KSh 80,000',
        features: [
          '5-page custom design',
          'Mobile responsive',
          'Contact form',
          'Basic SEO',
          '1 month support'
        ]
      },
      professional: {
        name: 'E-commerce / App',
        price: 'KSh 180,000',
        features: [
          'Online store / Web App',
          'Payment integration (M-Pesa)',
          'Admin dashboard',
          'Advanced SEO',
          '3 months support'
        ],
        popular: true
      },
      enterprise: {
        name: 'Custom Platform',
        price: 'Custom',
        features: [
          'Complex web platform',
          'Custom APIs',
          'Scalable architecture',
          'Advanced security',
          'Priority support'
        ]
      }
    },
    process: [
      {
        step: '01',
        title: 'Planning & Design',
        description: 'We map out the user journey and design high-fidelity mockups.',
        icon: <Target className="w-8 h-8" />
      },
      {
        step: '02',
        title: 'Development',
        description: 'We code your website using modern frameworks for speed and security.',
        icon: <Code className="w-8 h-8" />
      },
      {
        step: '03',
        title: 'Testing & Launch',
        description: 'Thorough testing across devices before going live.',
        icon: <CheckCircle className="w-8 h-8" />
      },
      {
        step: '04',
        title: 'Growth',
        description: 'Ongoing support and optimization for better results.',
        icon: <TrendingUp className="w-8 h-8" />
      }
    ],
    faqs: [
      {
        question: 'Do you use templates?',
        answer: 'No, we build custom websites tailored to your specific brand and requirements using code for better performance and flexibility.'
      },
      {
        question: 'Is hosting included?',
        answer: 'We can help you set up hosting on platforms like Vercel or local providers, but hosting fees are typically separate.'
      }
    ],
    seo: {
      title: 'Web Development Services Kenya | Custom Websites | BitWorks',
      description: 'Expert web development in Kenya. Custom websites, e-commerce stores, and web applications built with React and Next.js.',
      keywords: ['web design Kenya', 'website development Nairobi', 'custom websites Kenya', 'React developers Kenya']
    }
  },
  {
    id: 'mobile-app-development',
    title: 'Mobile App Development',
    description: 'Launch high-quality iOS and Android apps that users love.',
    longDescription: 'We specialize in building cross-platform mobile applications using React Native. This allows us to deliver native-like performance for both iOS and Android from a single codebase, reducing development time and cost while maintaining high quality.',
    icon: <Smartphone className="w-12 h-12" />,
    features: [
      'iOS & Android Apps (React Native)',
      'App Store & Play Store Deployment',
      'Push Notifications',
      'Offline Functionality',
      'Maps & Location Services',
      'Camera & Hardware Integration',
      'In-App Purchases',
      'User Authentication'
    ],
    technologies: ['React Native', 'Expo', 'Firebase', 'Redux', 'TypeScript', 'Node.js'],
    color: 'from-indigo-500 to-purple-600',
    bgColor: 'bg-indigo-50',
    pricing: {
      basic: {
        name: 'MVP App',
        price: 'KSh 250,000',
        features: [
          'Core features only',
          'iOS & Android',
          'Basic UI/UX',
          'Firebase backend',
          '2 months support'
        ]
      },
      professional: {
        name: 'Pro App',
        price: 'KSh 500,000',
        features: [
          'Full feature set',
          'Custom UI/UX design',
          'Advanced backend',
          'Push notifications',
          '6 months support'
        ],
        popular: true
      },
      enterprise: {
        name: 'Enterprise Solution',
        price: 'Custom',
        features: [
          'Complex ecosystem',
          'Custom integrations',
          'High security',
          'Dedicated team',
          'SLA support'
        ]
      }
    },
    process: [
      {
        step: '01',
        title: 'App Strategy',
        description: 'Defining core features, user flow, and technical architecture.',
        icon: <Target className="w-8 h-8" />
      },
      {
        step: '02',
        title: 'UI/UX Design',
        description: 'Creating intuitive and engaging mobile interfaces.',
        icon: <Zap className="w-8 h-8" />
      },
      {
        step: '03',
        title: 'App Development',
        description: 'Building the app with React Native for peak performance.',
        icon: <Code className="w-8 h-8" />
      },
      {
        step: '04',
        title: 'Store Launch',
        description: 'Handling submission and approval on Apple App Store and Google Play.',
        icon: <Shield className="w-8 h-8" />
      }
    ],
    faqs: [
      {
        question: 'Does the price include both iOS and Android?',
        answer: 'Yes! Since we use React Native, we build for both platforms simultaneously, saving you time and money.'
      },
      {
        question: 'Who owns the code?',
        answer: 'You have full ownership of the source code and intellectual property once the project is paid for.'
      }
    ],
    seo: {
      title: 'Mobile App Development Kenya | iOS Android Apps | BitWorks',
      description: 'Top-rated mobile app development in Kenya. Native iOS and Android apps built with React Native. Get your app idea built today.',
      keywords: ['mobile apps Kenya', 'android app development Nairobi', 'iOS developers Kenya', 'React Native Kenya']
    }
  },
  {
    id: 'data-analytics-ai',
    title: 'Data Analytics & AI',
    description: 'Turn raw business data into actionable insights. We offer dashboards, predictive analytics, and churn models that help you grow smarter.',
    longDescription: 'Unlock the power of your data with our comprehensive analytics and AI solutions. We help Kenyan businesses make data-driven decisions through custom dashboards, predictive models, and machine learning algorithms tailored to your industry and market needs.',
    icon: <BarChart3 className="w-12 h-12" />,
    features: [
      'Real-time business dashboards',
      'Predictive analytics models',
      'Customer behavior insights',
      'Automated reporting',
      'AI-powered recommendations',
      'Machine learning solutions',
      'Data visualization',
      'Business intelligence',
      'Churn prediction models',
      'Sales forecasting',
      'Market trend analysis',
      'Custom data pipelines'
    ],
    technologies: ['Python', 'TensorFlow', 'Pandas', 'Tableau', 'Power BI', 'SQL', 'R', 'Scikit-learn', 'AWS', 'Google Cloud'],
    color: 'from-emerald-500 to-emerald-600',
    bgColor: 'bg-emerald-50',
    pricing: {
      basic: {
        name: 'Analytics Starter',
        price: 'KSh 200,000',
        features: [
          'Basic dashboard setup',
          'Data visualization',
          'Monthly reports',
          '3 data sources',
          '2 months support'
        ]
      },
      professional: {
        name: 'AI Professional',
        price: 'KSh 500,000',
        features: [
          'Advanced analytics dashboard',
          'Predictive models',
          'Real-time reporting',
          '5 data sources',
          'Custom visualizations',
          '6 months support',
          'API integrations'
        ],
        popular: true
      },
      enterprise: {
        name: 'Enterprise AI',
        price: 'Custom',
        features: [
          'Custom AI solutions',
          'Machine learning models',
          'Unlimited data sources',
          'Real-time analytics',
          'Custom algorithms',
          '12 months support',
          'Dedicated data scientist'
        ]
      }
    },
    process: [
      {
        step: '01',
        title: 'Data Assessment',
        description: 'We analyze your current data infrastructure and identify opportunities for improvement.',
        icon: <Database className="w-8 h-8" />
      },
      {
        step: '02',
        title: 'Model Development',
        description: 'Our data scientists develop custom models and algorithms for your specific use case.',
        icon: <Code className="w-8 h-8" />
      },
      {
        step: '03',
        title: 'Dashboard Creation',
        description: 'We build intuitive dashboards and visualizations to present your data insights.',
        icon: <Cloud className="w-8 h-8" />
      },
      {
        step: '04',
        title: 'Deployment & Training',
        description: 'We deploy your solution and train your team on how to use the new tools.',
        icon: <Shield className="w-8 h-8" />
      }
    ],
    faqs: [
      {
        question: 'What types of data can you analyze?',
        answer: 'We can work with any structured or unstructured data including sales data, customer information, website analytics, social media data, and more.'
      },
      {
        question: 'Do I need technical knowledge to use your analytics tools?',
        answer: 'No, our dashboards are designed to be user-friendly. We also provide training and documentation for your team.'
      },
      {
        question: 'How accurate are your predictive models?',
        answer: 'Our models typically achieve 85-95% accuracy depending on data quality and complexity. We continuously monitor and improve model performance.'
      },
      {
        question: 'Can you integrate with our existing systems?',
        answer: 'Yes, we can integrate with most business systems including CRMs, ERPs, databases, and cloud platforms through APIs and custom connectors.'
      }
    ],
    seo: {
      title: 'Data Analytics & AI Services Kenya | Business Intelligence | BitWorks',
      description: 'Transform your business with data analytics and AI solutions in Kenya. Custom dashboards, predictive analytics, machine learning, and business intelligence services.',
      keywords: ['data analytics Kenya', 'business intelligence Kenya', 'AI services Kenya', 'machine learning Kenya', 'predictive analytics', 'data visualization Kenya']
    }
  },
  {
    id: 'influencer-campaign-systems',
    title: 'Influencer Campaign Systems',
    description: 'Simplify influencer campaign management. From proposal to payment, track everything in one platform.',
    longDescription: 'Streamline your influencer marketing with our comprehensive campaign management platform. From influencer discovery and matching to automated payments and performance tracking, we provide everything you need to run successful influencer campaigns at scale.',
    icon: <Users className="w-12 h-12" />,
    features: [
      'Campaign management platform',
      'Influencer discovery and matching',
      'Automated payment processing',
      'Performance tracking',
      'Content approval workflows',
      'Social media integration',
      'Analytics and reporting',
      'Contract management',
      'ROI tracking',
      'Brand safety monitoring',
      'Multi-platform support',
      'Custom reporting'
    ],
    technologies: ['React', 'Node.js', 'MongoDB', 'Stripe', 'Social APIs', 'AWS', 'Redis', 'Elasticsearch'],
    color: 'from-purple-500 to-purple-600',
    bgColor: 'bg-purple-50',
    pricing: {
      basic: {
        name: 'Starter Platform',
        price: 'KSh 300,000',
        features: [
          'Basic campaign management',
          'Up to 50 influencers',
          'Payment processing',
          'Basic analytics',
          '3 months support'
        ]
      },
      professional: {
        name: 'Professional Platform',
        price: 'KSh 750,000',
        features: [
          'Advanced campaign tools',
          'Up to 200 influencers',
          'Automated payments',
          'Advanced analytics',
          'Content approval',
          '6 months support',
          'API access'
        ],
        popular: true
      },
      enterprise: {
        name: 'Enterprise Platform',
        price: 'Custom',
        features: [
          'Unlimited influencers',
          'Custom features',
          'White-label solution',
          'Advanced reporting',
          'Dedicated support',
          '12 months support',
          'Custom integrations'
        ]
      }
    },
    process: [
      {
        step: '01',
        title: 'Requirements Analysis',
        description: 'We understand your influencer marketing needs and platform requirements.',
        icon: <Code className="w-8 h-8" />
      },
      {
        step: '02',
        title: 'Platform Design',
        description: 'We design the user interface and user experience for your campaign management platform.',
        icon: <Database className="w-8 h-8" />
      },
      {
        step: '03',
        title: 'Development & Integration',
        description: 'We build the platform and integrate with social media APIs and payment systems.',
        icon: <Cloud className="w-8 h-8" />
      },
      {
        step: '04',
        title: 'Launch & Training',
        description: 'We launch your platform and train your team on how to use all features effectively.',
        icon: <Shield className="w-8 h-8" />
      }
    ],
    faqs: [
      {
        question: 'Can you integrate with all social media platforms?',
        answer: 'Yes, we can integrate with Instagram, TikTok, YouTube, Twitter, Facebook, and LinkedIn through their official APIs.'
      },
      {
        question: 'How do you handle influencer payments?',
        answer: 'We support multiple payment methods including bank transfers, mobile money, and international payment gateways like PayPal and Stripe.'
      },
      {
        question: 'Can I track campaign performance in real-time?',
        answer: 'Yes, our platform provides real-time analytics including reach, engagement, conversions, and ROI metrics.'
      },
      {
        question: 'Is the platform customizable for my brand?',
        answer: 'Absolutely! We offer white-label solutions and can customize the platform to match your brand identity and specific requirements.'
      }
    ],
    seo: {
      title: 'Influencer Campaign Management Platform Kenya | BitWorks',
      description: 'Professional influencer marketing platform in Kenya. Manage campaigns, track performance, process payments, and scale your influencer marketing efforts.',
      keywords: ['influencer marketing Kenya', 'campaign management platform', 'influencer platform Kenya', 'social media marketing', 'influencer payments Kenya']
    }
  },
  {
    id: 'automation-integration',
    title: 'Automation & Integration',
    description: 'Connect your tools, automate your workflows, and focus on what matters most — growth.',
    longDescription: 'Eliminate manual work and boost productivity with our automation and integration services. We connect your business tools, automate repetitive tasks, and create seamless workflows that save time and reduce errors while improving efficiency.',
    icon: <Zap className="w-12 h-12" />,
    features: [
      'Workflow automation',
      'Third-party integrations',
      'API development',
      'Process optimization',
      'Custom automation solutions',
      'CRM integrations',
      'Email marketing automation',
      'Inventory management',
      'Data synchronization',
      'Custom webhooks',
      'Zapier alternatives',
      'Business process automation',
      'Custom automation solutions',
      'AI-powered automation & n8n',
    ],
    technologies: ['Python', 'Zapier', 'Webhooks', 'REST APIs', 'GraphQL', 'Docker', 'AWS Lambda', 'Node.js', 'PostgreSQL', 'n8n', 'AI', 'LLMs', 'LangChain', 'LangGraph'],
    color: 'from-orange-500 to-orange-600',
    bgColor: 'bg-orange-50',
    pricing: {
      basic: {
        name: 'Basic Automation',
        price: 'KSh 100,000',
        features: [
          '3 tool integrations',
          'Basic workflow automation',
          'Email automation setup',
          '2 months support',
          'Documentation'
        ]
      },
      professional: {
        name: 'Professional Automation',
        price: 'KSh 250,000',
        features: [
          '10 tool integrations',
          'Advanced workflows',
          'Custom API development',
          'Data synchronization',
          '6 months support',
          'Training sessions'
        ],
        popular: true
      },
      enterprise: {
        name: 'Enterprise Automation',
        price: 'Custom',
        features: [
          'Unlimited integrations',
          'Custom automation solutions',
          'Complex workflows',
          'Dedicated support',
          '12 months support',
          'Priority development'
        ]
      }
    },
    process: [
      {
        step: '01',
        title: 'Process Analysis',
        description: 'We analyze your current workflows and identify automation opportunities.',
        icon: <Code className="w-8 h-8" />
      },
      {
        step: '02',
        title: 'Solution Design',
        description: 'We design custom automation solutions and integration architectures.',
        icon: <Database className="w-8 h-8" />
      },
      {
        step: '03',
        title: 'Development & Testing',
        description: 'We build and thoroughly test your automation solutions.',
        icon: <Cloud className="w-8 h-8" />
      },
      {
        step: '04',
        title: 'Deployment & Monitoring',
        description: 'We deploy your solutions and set up monitoring for optimal performance.',
        icon: <Shield className="w-8 h-8" />
      }
    ],
    faqs: [
      {
        question: 'What tools can you integrate?',
        answer: 'We can integrate with over 1000+ tools including CRMs, email platforms, payment systems, social media, and custom business applications.'
      },
      {
        question: 'How much time can automation save?',
        answer: 'Most businesses save 10-20 hours per week through automation. Some complex workflows can save up to 40+ hours weekly.'
      },
      {
        question: 'Is my data secure during integration?',
        answer: 'Yes, we use enterprise-grade security measures including encryption, secure APIs, and follow data protection best practices.'
      },
      {
        question: 'Can you modify existing automations?',
        answer: 'Absolutely! We provide ongoing support and can modify or enhance your existing automations as your business grows.'
      }
    ],
    seo: {
      title: 'Business Automation & Integration Services Kenya | BitWorks',
      description: 'Automate your business processes and integrate tools in Kenya. Workflow automation, API development, CRM integration, and custom automation solutions.',
      keywords: ['business automation Kenya', 'workflow automation', 'API integration Kenya', 'CRM integration', 'business process automation', 'Zapier alternative Kenya']
    }
  },
  {
    id: 'seo-optimization',
    title: 'SEO & Digital Marketing',
    description: 'Boost your online visibility and drive qualified traffic with our comprehensive SEO and digital marketing strategies designed for the Kenyan market.',
    longDescription: 'Dominate search results in Kenya with our comprehensive SEO and digital marketing services. We help local businesses increase their online visibility, attract more qualified leads, and grow their revenue through strategic search engine optimization, content marketing, and digital advertising campaigns tailored specifically for the Kenyan market.',
    icon: <Search className="w-12 h-12" />,
    features: [
      'Keyword research and analysis',
      'On-page SEO optimization',
      'Technical SEO audits',
      'Local SEO for Kenyan market',
      'Content marketing strategy',
      'Link building campaigns',
      'Google Analytics setup',
      'Social media optimization',
      'Local business listings',
      'Schema markup implementation',
      'Mobile SEO optimization',
      'Performance monitoring'
    ],
    technologies: ['Google Analytics', 'Search Console', 'SEMrush', 'Ahrefs', 'Moz', 'Schema Markup', 'Google My Business', 'Facebook Ads', 'Google Ads'],
    color: 'from-red-500 to-red-600',
    bgColor: 'bg-red-50',
    pricing: {
      basic: {
        name: 'SEO Starter',
        price: 'KSh 25,000',
        features: [
          '5 keyword research',
          'Basic on-page optimization',
          'Google Analytics setup',
          'Monthly performance report',
          'Email support'
        ]
      },
      professional: {
        name: 'SEO Professional',
        price: 'KSh 45,000',
        features: [
          '15 keyword research',
          'Complete on-page optimization',
          'Technical SEO audit',
          'Content marketing strategy',
          'Link building (5 links/month)',
          'Bi-weekly performance reports',
          'Priority support'
        ],
        popular: true
      },
      enterprise: {
        name: 'SEO Enterprise',
        price: 'KSh 75,000',
        features: [
          'Unlimited keyword research',
          'Full technical optimization',
          'Advanced content strategy',
          'Comprehensive link building',
          'Local SEO optimization',
          'Weekly performance reports',
          'Dedicated account manager',
          'Phone support'
        ]
      }
    },
    process: [
      {
        step: '01',
        title: 'SEO Audit & Analysis',
        description: 'Comprehensive analysis of your current SEO performance, technical issues, and keyword opportunities.',
        icon: <Search className="w-8 h-8" />
      },
      {
        step: '02',
        title: 'Keyword Research',
        description: 'Identify high-value keywords and search terms that your target audience in Kenya is searching for.',
        icon: <Target className="w-8 h-8" />
      },
      {
        step: '03',
        title: 'On-Page Optimization',
        description: 'Optimize your website content, meta tags, headings, and structure for better search engine visibility.',
        icon: <Globe className="w-8 h-8" />
      },
      {
        step: '04',
        title: 'Content Strategy',
        description: 'Develop and execute a content marketing strategy that attracts and engages your target audience.',
        icon: <Users className="w-8 h-8" />
      },
      {
        step: '05',
        title: 'Link Building',
        description: 'Build high-quality backlinks from reputable websites to improve your domain authority.',
        icon: <TrendingUp className="w-8 h-8" />
      },
      {
        step: '06',
        title: 'Monitoring & Reporting',
        description: 'Track your SEO performance with detailed reports and continuous optimization.',
        icon: <BarChart3 className="w-8 h-8" />
      }
    ],
    faqs: [
      {
        question: 'How long does it take to see SEO results?',
        answer: 'Typically, you\'ll see initial improvements in 2-3 months, with significant results in 6-12 months. SEO is a long-term strategy that builds sustainable organic traffic.'
      },
      {
        question: 'Do you work with local Kenyan businesses?',
        answer: 'Yes, we specialize in local SEO for Kenyan businesses and understand the unique search behavior and preferences of Kenyan customers.'
      },
      {
        question: 'What\'s included in your SEO reports?',
        answer: 'Our reports include keyword rankings, organic traffic growth, backlink analysis, technical SEO issues, and actionable recommendations for improvement.'
      },
      {
        question: 'Can you help with Google My Business optimization?',
        answer: 'Absolutely! We optimize your Google My Business profile, manage reviews, and ensure your business appears prominently in local search results.'
      }
    ],
    seo: {
      title: 'SEO & Digital Marketing Services Kenya | Search Engine Optimization | BitWorks',
      description: 'Professional SEO and digital marketing services in Kenya. Boost your online visibility, drive qualified traffic, and grow your business with our proven SEO strategies.',
      keywords: ['SEO services Kenya', 'digital marketing Kenya', 'search engine optimization', 'local SEO Kenya', 'content marketing Kenya', 'Google Analytics Kenya']
    }
  }
];

interface ServicePageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = services.find(s => s.id === slug);

  if (!service) {
    notFound();
  }

  return (
    <div className="min-h-screen">
      <Navigation />
      <ServicePageClient service={service} />
      <Footer />
    </div>
  );
}

// Generate static params for all services
export async function generateStaticParams() {
  return services.map((service) => ({
    slug: service.id,
  }));
}

// Generate metadata for SEO
export async function generateMetadata({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = services.find(s => s.id === slug);

  if (!service) {
    return {
      title: 'Service Not Found | BitWorks',
      description: 'The requested service could not be found.',
    };
  }

  return {
    title: service.seo.title,
    description: service.seo.description,
    keywords: service.seo.keywords.join(', '),
    openGraph: {
      title: service.seo.title,
      description: service.seo.description,
      type: 'website',
      locale: 'en_KE',
      siteName: 'BitWorks',
    },
    twitter: {
      card: 'summary_large_image',
      title: service.seo.title,
      description: service.seo.description,
    },
    alternates: {
      canonical: `https://www.bitworkske.com/services/${service.id}`,
    },
  };
}
