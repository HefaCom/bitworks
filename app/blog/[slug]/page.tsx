import { motion } from 'framer-motion';
import Navigation from '../../components/Navigation';
import Footer from '../../components/Footer';
import BlogPostClient from './BlogPostClient';
import { 
  Calendar, 
  User, 
  Tag, 
  ArrowRight,
  Clock,
  Eye,
  Share2,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Facebook,
  Twitter,
  Linkedin,
  Mail
} from 'lucide-react';
import Link from 'next/link';
import { notFound } from 'next/navigation';

interface BlogPost {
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
  tags: string[];
  image: string;
  featured: boolean;
  seo: {
    title: string;
    description: string;
    keywords: string[];
  };
  relatedPosts: number[];
}

const blogPosts: BlogPost[] = [
  {
    id: 1,
    slug: 'future-ecommerce-kenya-trends-opportunities',
    title: 'The Future of E-commerce in Kenya: Trends and Opportunities',
    excerpt: 'Explore the rapidly evolving e-commerce landscape in Kenya and discover key trends that are shaping the future of online retail.',
    content: `
      <h2>Introduction</h2>
      <p>Kenya's e-commerce sector is experiencing unprecedented growth, driven by increasing internet penetration, mobile money adoption, and changing consumer behaviors. As we look ahead, several key trends are emerging that will shape the future of online retail in Kenya.</p>

      <h2>Current E-commerce Landscape in Kenya</h2>
      <p>Kenya's e-commerce market has grown significantly over the past decade, with platforms like Jumia, Kilimall, and Masoko leading the charge. The COVID-19 pandemic accelerated digital adoption, with many businesses pivoting to online sales to survive and thrive.</p>

      <h3>Key Statistics</h3>
      <ul>
        <li>E-commerce market size: $2.1 billion (2023)</li>
        <li>Annual growth rate: 15-20%</li>
        <li>Mobile commerce penetration: 85%</li>
        <li>M-Pesa integration: 90% of online transactions</li>
      </ul>

      <h2>Emerging Trends</h2>

      <h3>1. Mobile-First Commerce</h3>
      <p>With over 90% of Kenyans accessing the internet via mobile devices, mobile-first commerce is not just a trend—it's a necessity. Businesses must optimize their online presence for mobile users, ensuring fast loading times and intuitive user experiences.</p>

      <h3>2. Social Commerce Integration</h3>
      <p>Social media platforms are becoming powerful sales channels. Instagram Shopping, Facebook Marketplace, and WhatsApp Business are enabling direct sales through social media, particularly popular among younger demographics.</p>

      <h3>3. Localized Payment Solutions</h3>
      <p>M-Pesa remains the dominant payment method, but we're seeing growth in other local payment solutions like Airtel Money, T-Kash, and bank-to-mobile transfers. Businesses must integrate multiple payment options to serve all customer segments.</p>

      <h3>4. AI-Powered Personalization</h3>
      <p>Artificial intelligence is enabling more personalized shopping experiences. From product recommendations to dynamic pricing, AI is helping businesses better understand and serve their customers.</p>

      <h3>5. Sustainability and Ethical Commerce</h3>
      <p>Consumers are increasingly conscious of environmental impact and ethical business practices. E-commerce businesses that prioritize sustainability and social responsibility are gaining competitive advantages.</p>

      <h2>Opportunities for Growth</h2>

      <h3>Rural Market Penetration</h3>
      <p>While urban areas have high e-commerce adoption, rural markets remain largely untapped. Businesses that can solve last-mile delivery challenges and offer relevant products will find significant growth opportunities.</p>

      <h3>Cross-Border E-commerce</h3>
      <p>The East African Community (EAC) presents opportunities for cross-border e-commerce. Businesses can expand their reach across Kenya, Uganda, Tanzania, Rwanda, and Burundi.</p>

      <h3>B2B E-commerce</h3>
      <p>While B2C e-commerce gets most attention, B2B e-commerce is growing rapidly. Businesses are increasingly purchasing supplies, equipment, and services online.</p>

      <h2>Challenges and Solutions</h2>

      <h3>Logistics and Delivery</h3>
      <p>Last-mile delivery remains a significant challenge, especially in rural areas. Solutions include:</p>
      <ul>
        <li>Partnership with local delivery services</li>
        <li>Pickup point networks</li>
        <li>Drone delivery for remote areas</li>
        <li>Community-based delivery models</li>
      </ul>

      <h3>Trust and Security</h3>
      <p>Building customer trust is crucial for e-commerce success. Key strategies include:</p>
      <ul>
        <li>Secure payment processing</li>
        <li>Clear return and refund policies</li>
        <li>Customer reviews and ratings</li>
        <li>Transparent pricing</li>
      </ul>

      <h2>Technology Infrastructure</h2>
      <p>Reliable internet connectivity and mobile network coverage are essential for e-commerce growth. The government's digital transformation initiatives and private sector investments in infrastructure are supporting this growth.</p>

      <h2>Future Outlook</h2>
      <p>The future of e-commerce in Kenya looks promising, with continued growth expected across all sectors. Businesses that embrace technology, focus on customer experience, and adapt to changing consumer behaviors will thrive in this dynamic market.</p>

      <h2>Conclusion</h2>
      <p>Kenya's e-commerce sector is at an inflection point, with tremendous opportunities for businesses willing to innovate and adapt. By understanding current trends and preparing for future changes, businesses can position themselves for success in this rapidly evolving market.</p>
    `,
    author: {
      name: 'John Mwangi',
      bio: 'Full-stack developer with 8+ years experience in building scalable e-commerce solutions. Passionate about using technology to solve real-world problems in Kenya.',
      avatar: 'JM',
      social: {
        twitter: 'https://twitter.com/johnmwangi',
        linkedin: 'https://linkedin.com/in/johnmwangi',
        github: 'https://github.com/johnmwangi'
      }
    },
    date: '2024-01-15',
    readTime: '5 min read',
    views: 1250,
    category: 'E-commerce',
    tags: ['E-commerce', 'Kenya', 'Digital Trends', 'Online Retail', 'Mobile Commerce', 'M-Pesa'],
    image: '/api/placeholder/800/400',
    featured: true,
    seo: {
      title: 'Future of E-commerce in Kenya: Trends & Opportunities 2024 | BitWorks Kenya',
      description: 'Discover the latest e-commerce trends in Kenya including mobile commerce, social selling, AI personalization, and growth opportunities for online businesses.',
      keywords: ['e-commerce Kenya', 'online retail trends', 'mobile commerce Kenya', 'M-Pesa integration', 'digital transformation Kenya', 'e-commerce opportunities']
    },
    relatedPosts: [2, 3, 4]
  },
  {
    id: 2,
    slug: 'mpesa-integration-complete-developer-guide',
    title: 'M-Pesa Integration: A Complete Guide for Developers',
    excerpt: 'Learn how to integrate M-Pesa payments into your web and mobile applications with our comprehensive developer guide.',
    content: `
      <h2>Introduction</h2>
      <p>M-Pesa has revolutionized payments in Kenya and East Africa, making it essential for developers to understand how to integrate this mobile money service into their applications. This comprehensive guide will walk you through everything you need to know about M-Pesa integration.</p>

      <h2>Understanding M-Pesa APIs</h2>
      <p>M-Pesa provides several APIs for different payment scenarios. The main APIs include:</p>

      <h3>1. STK Push (Lipa na M-Pesa Online)</h3>
      <p>This is the most popular integration method, allowing customers to pay directly from their M-Pesa account without leaving your application.</p>

      <h3>2. C2B (Customer to Business)</h3>
      <p>Enables customers to initiate payments by entering your business's paybill or till number.</p>

      <h3>3. B2C (Business to Customer)</h3>
      <p>Allows businesses to send money to customers' M-Pesa accounts.</p>

      <h3>4. B2B (Business to Business)</h3>
      <p>Facables business-to-business payments between organizations.</p>

      <h2>Getting Started</h2>

      <h3>Prerequisites</h3>
      <ul>
        <li>Valid M-Pesa developer account</li>
        <li>Business registration documents</li>
        <li>Valid phone number for testing</li>
        <li>HTTPS-enabled server for callbacks</li>
      </ul>

      <h3>Sandbox vs Production</h3>
      <p>M-Pesa provides a sandbox environment for testing. Always test thoroughly in sandbox before moving to production.</p>

      <h2>STK Push Implementation</h2>

      <h3>Step 1: Authentication</h3>
      <p>First, you need to authenticate with M-Pesa's OAuth API to get an access token.</p>

      <pre><code>
// Authentication example
const authenticate = async () => {
  const auth = Buffer.from(\`\${consumerKey}:\${consumerSecret}\`).toString('base64');
  
  const response = await fetch('https://sandbox.safaricom.com/oauth/v1/generate?grant_type=client_credentials', {
    method: 'GET',
    headers: {
      'Authorization': \`Basic \${auth}\`
    }
  });
  
  const data = await response.json();
  return data.access_token;
};
      </code></pre>

      <h3>Step 2: Initiate STK Push</h3>
      <p>Use the access token to initiate the STK push request.</p>

      <pre><code>
// STK Push initiation
const initiateSTKPush = async (phoneNumber, amount, accountReference) => {
  const accessToken = await authenticate();
  
  const stkPushData = {
    BusinessShortCode: '174379',
    Password: generatePassword(),
    Timestamp: getTimestamp(),
    TransactionType: 'CustomerPayBillOnline',
    Amount: amount,
    PartyA: phoneNumber,
    PartyB: '174379',
    PhoneNumber: phoneNumber,
    CallBackURL: 'https://yourdomain.com/callback',
    AccountReference: accountReference,
    TransactionDesc: 'Payment for services'
  };
  
  const response = await fetch('https://sandbox.safaricom.com/mpesa/stkpush/v1/processrequest', {
    method: 'POST',
    headers: {
      'Authorization': \`Bearer \${accessToken}\`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(stkPushData)
  });
  
  return response.json();
};
      </code></pre>

      <h2>Handling Callbacks</h2>
      <p>M-Pesa will send payment results to your callback URL. It's crucial to handle these callbacks properly.</p>

      <pre><code>
// Callback handler example
app.post('/callback', (req, res) => {
  const { Body } = req.body;
  const { stkCallback } = Body;
  
  if (stkCallback.ResultCode === 0) {
    // Payment successful
    const { CheckoutRequestID, MerchantRequestID } = stkCallback;
    // Update your database
    updatePaymentStatus(CheckoutRequestID, 'completed');
  } else {
    // Payment failed
    console.log('Payment failed:', stkCallback.ResultDesc);
  }
  
  res.status(200).json({ ResultCode: 0, ResultDesc: 'Success' });
});
      </code></pre>

      <h2>Security Best Practices</h2>

      <h3>1. Validate Callbacks</h3>
      <p>Always validate that callbacks are coming from M-Pesa by checking the source IP and using webhook signatures.</p>

      <h3>2. Encrypt Sensitive Data</h3>
      <p>Store sensitive information like consumer keys and secrets encrypted in your database.</p>

      <h3>3. Use HTTPS</h3>
      <p>Always use HTTPS for all M-Pesa API calls and callback URLs.</p>

      <h3>4. Implement Rate Limiting</h3>
      <p>Protect your API endpoints from abuse by implementing rate limiting.</p>

      <h2>Testing Your Integration</h2>

      <h3>Test Phone Numbers</h3>
      <p>M-Pesa provides specific test phone numbers for sandbox testing. Use these numbers to test your integration thoroughly.</p>

      <h3>Test Scenarios</h3>
      <ul>
        <li>Successful payments</li>
        <li>Insufficient funds</li>
        <li>Invalid phone numbers</li>
        <li>Network timeouts</li>
        <li>User cancellation</li>
      </ul>

      <h2>Common Issues and Solutions</h2>

      <h3>1. Invalid Phone Number Format</h3>
      <p>Ensure phone numbers are in the format 254XXXXXXXXX (without the + sign).</p>

      <h3>2. Callback URL Issues</h3>
      <p>Make sure your callback URL is accessible and returns a 200 status code.</p>

      <h3>3. Timestamp Issues</h3>
      <p>Use the correct timestamp format (YYYYMMDDHHMMSS) and ensure your server time is synchronized.</p>

      <h2>Production Deployment</h2>

      <h3>1. Update API URLs</h3>
      <p>Change from sandbox URLs to production URLs when going live.</p>

      <h3>2. Update Credentials</h3>
      <p>Use production consumer key and secret instead of sandbox credentials.</p>

      <h3>3. Monitor Transactions</h3>
      <p>Implement proper logging and monitoring for all M-Pesa transactions.</p>

      <h2>Conclusion</h2>
      <p>M-Pesa integration is essential for any business operating in Kenya. By following this guide and implementing proper security measures, you can successfully integrate M-Pesa payments into your application and provide a seamless payment experience for your customers.</p>
    `,
    author: {
      name: 'Sarah Wanjiku',
      bio: 'Senior developer specializing in payment integrations and fintech solutions. Expert in M-Pesa, Stripe, and other payment gateways.',
      avatar: 'SW',
      social: {
        twitter: 'https://twitter.com/sarahwanjiku',
        linkedin: 'https://linkedin.com/in/sarahwanjiku',
        github: 'https://github.com/sarahwanjiku'
      }
    },
    date: '2024-01-10',
    readTime: '8 min read',
    views: 2100,
    category: 'Development',
    tags: ['M-Pesa', 'Payment Integration', 'API', 'Mobile Money', 'Fintech', 'Kenya'],
    image: '/api/placeholder/800/400',
    featured: true,
    seo: {
      title: 'M-Pesa Integration Guide for Developers | Complete API Tutorial | BitWorks Kenya',
      description: 'Complete guide to M-Pesa integration for developers. Learn STK Push, C2B, B2C APIs with code examples, security best practices, and production deployment tips.',
      keywords: ['M-Pesa integration', 'payment API Kenya', 'mobile money integration', 'STK Push tutorial', 'M-Pesa developer guide', 'payment gateway Kenya']
    },
    relatedPosts: [1, 3, 5]
  },
  {
    id: 3,
    slug: 'data-analytics-small-businesses-getting-started',
    title: 'Data Analytics for Small Businesses: Getting Started',
    excerpt: 'Discover how small businesses in Kenya can leverage data analytics to make better decisions and drive growth.',
    content: `
      <h2>Introduction</h2>
      <p>Data analytics is no longer just for large corporations. Small businesses in Kenya can leverage data to make informed decisions, improve operations, and drive growth. This guide will help you get started with data analytics for your small business.</p>

      <h2>Why Data Analytics Matters for Small Businesses</h2>

      <h3>1. Better Decision Making</h3>
      <p>Data-driven decisions are more likely to succeed than gut feelings. Analytics helps you understand what's working and what isn't.</p>

      <h3>2. Customer Insights</h3>
      <p>Understand your customers better - their preferences, buying patterns, and behavior - to serve them more effectively.</p>

      <h3>3. Operational Efficiency</h3>
      <p>Identify bottlenecks and inefficiencies in your operations to improve productivity and reduce costs.</p>

      <h3>4. Competitive Advantage</h3>
      <p>Small businesses that use data effectively can compete with larger companies by being more agile and responsive.</p>

      <h2>Getting Started: What Data to Collect</h2>

      <h3>Customer Data</h3>
      <ul>
        <li>Contact information</li>
        <li>Purchase history</li>
        <li>Communication preferences</li>
        <li>Demographics</li>
        <li>Behavior patterns</li>
      </ul>

      <h3>Sales Data</h3>
      <ul>
        <li>Revenue by product/service</li>
        <li>Sales trends over time</li>
        <li>Customer acquisition cost</li>
        <li>Average order value</li>
        <li>Sales by channel</li>
      </ul>

      <h3>Marketing Data</h3>
      <ul>
        <li>Website traffic</li>
        <li>Social media engagement</li>
        <li>Email campaign performance</li>
        <li>Lead generation metrics</li>
        <li>Conversion rates</li>
      </ul>

      <h3>Operational Data</h3>
      <ul>
        <li>Inventory levels</li>
        <li>Staff productivity</li>
        <li>Cost per transaction</li>
        <li>Process completion times</li>
        <li>Quality metrics</li>
      </ul>

      <h2>Tools and Platforms</h2>

      <h3>Free Tools</h3>
      <ul>
        <li><strong>Google Analytics:</strong> Website traffic analysis</li>
        <li><strong>Google Data Studio:</strong> Data visualization</li>
        <li><strong>Excel/Google Sheets:</strong> Basic data analysis</li>
        <li><strong>Facebook Insights:</strong> Social media analytics</li>
      </ul>

      <h3>Paid Tools</h3>
      <ul>
        <li><strong>Tableau:</strong> Advanced data visualization</li>
        <li><strong>Power BI:</strong> Business intelligence platform</li>
        <li><strong>HubSpot:</strong> All-in-one marketing and sales platform</li>
        <li><strong>Zoho Analytics:</strong> Affordable business intelligence</li>
      </ul>

      <h2>Setting Up Your Analytics</h2>

      <h3>Step 1: Define Your Goals</h3>
      <p>What do you want to achieve with data analytics? Common goals include:</p>
      <ul>
        <li>Increase sales</li>
        <li>Improve customer satisfaction</li>
        <li>Reduce costs</li>
        <li>Optimize marketing spend</li>
        <li>Improve operational efficiency</li>
      </ul>

      <h3>Step 2: Choose Key Metrics</h3>
      <p>Select 5-10 key metrics that align with your goals. Examples:</p>
      <ul>
        <li>Monthly recurring revenue (MRR)</li>
        <li>Customer acquisition cost (CAC)</li>
        <li>Customer lifetime value (CLV)</li>
        <li>Conversion rate</li>
        <li>Churn rate</li>
      </ul>

      <h3>Step 3: Set Up Data Collection</h3>
      <p>Implement data collection systems:</p>
      <ul>
        <li>Install Google Analytics on your website</li>
        <li>Set up customer data collection forms</li>
        <li>Track sales in a CRM system</li>
        <li>Monitor social media metrics</li>
      </ul>

      <h2>Common Analytics Use Cases</h2>

      <h3>1. Customer Segmentation</h3>
      <p>Group your customers based on behavior, demographics, or value to tailor your marketing and service delivery.</p>

      <h3>2. Sales Forecasting</h3>
      <p>Use historical data to predict future sales and plan inventory and resources accordingly.</p>

      <h3>3. Marketing Optimization</h3>
      <p>Identify which marketing channels and campaigns are most effective and allocate budget accordingly.</p>

      <h3>4. Product Performance</h3>
      <p>Analyze which products or services are most profitable and popular to focus your efforts.</p>

      <h3>5. Operational Efficiency</h3>
      <p>Identify bottlenecks and inefficiencies in your processes to improve productivity.</p>

      <h2>Data Visualization Best Practices</h2>

      <h3>1. Keep It Simple</h3>
      <p>Use clear, simple charts that are easy to understand. Avoid cluttered visualizations.</p>

      <h3>2. Choose the Right Chart Type</h3>
      <ul>
        <li>Line charts for trends over time</li>
        <li>Bar charts for comparisons</li>
        <li>Pie charts for proportions</li>
        <li>Scatter plots for correlations</li>
      </ul>

      <h3>3. Use Color Effectively</h3>
      <p>Use color to highlight important information, but don't overdo it. Stick to a consistent color scheme.</p>

      <h3>4. Tell a Story</h3>
      <p>Present your data in a way that tells a clear story about your business performance.</p>

      <h2>Common Pitfalls to Avoid</h2>

      <h3>1. Analysis Paralysis</h3>
      <p>Don't get stuck analyzing data without taking action. Focus on actionable insights.</p>

      <h3>2. Vanity Metrics</h3>
      <p>Avoid focusing on metrics that look good but don't drive business value.</p>

      <h3>3. Data Quality Issues</h3>
      <p>Ensure your data is accurate, complete, and up-to-date before making decisions.</p>

      <h3>4. Ignoring Context</h3>
      <p>Always consider external factors that might affect your data, such as seasonality or market changes.</p>

      <h2>Building a Data-Driven Culture</h2>

      <h3>1. Start Small</h3>
      <p>Begin with simple analytics and gradually build more sophisticated analysis capabilities.</p>

      <h3>2. Train Your Team</h3>
      <p>Ensure your team understands how to interpret and use data effectively.</p>

      <h3>3. Make Data Accessible</h3>
      <p>Create dashboards and reports that are easy to access and understand.</p>

      <h3>4. Regular Reviews</h3>
      <p>Schedule regular data review sessions to track progress and identify new opportunities.</p>

      <h2>ROI of Data Analytics</h2>
      <p>Small businesses that implement data analytics typically see:</p>
      <ul>
        <li>10-20% increase in revenue</li>
        <li>15-25% improvement in operational efficiency</li>
        <li>20-30% better customer retention</li>
        <li>25-35% more effective marketing spend</li>
      </ul>

      <h2>Getting Help</h2>
      <p>If you need help implementing data analytics for your small business, consider:</p>
      <ul>
        <li>Hiring a data analyst consultant</li>
        <li>Using analytics services from companies like BitWorks Kenya</li>
        <li>Taking online courses on business analytics</li>
        <li>Joining local business groups focused on digital transformation</li>
      </ul>

      <h2>Conclusion</h2>
      <p>Data analytics is a powerful tool for small businesses in Kenya. By starting small, focusing on actionable insights, and building a data-driven culture, you can significantly improve your business performance and competitiveness. The key is to start now and continuously improve your analytics capabilities over time.</p>
    `,
    author: {
      name: 'David Kimani',
      bio: 'Data scientist and business intelligence expert with 6+ years experience helping Kenyan businesses leverage data for growth.',
      avatar: 'DK',
      social: {
        twitter: 'https://twitter.com/davidkimani',
        linkedin: 'https://linkedin.com/in/davidkimani',
        github: 'https://github.com/davidkimani'
      }
    },
    date: '2024-01-05',
    readTime: '6 min read',
    views: 980,
    category: 'Analytics',
    tags: ['Data Analytics', 'Small Business', 'Business Intelligence', 'Growth', 'Kenya', 'ROI'],
    image: '/api/placeholder/800/400',
    featured: false,
    seo: {
      title: 'Data Analytics for Small Businesses Kenya | Complete Guide 2024 | BitWorks Kenya',
      description: 'Learn how small businesses in Kenya can use data analytics to make better decisions, improve operations, and drive growth. Free tools, best practices, and ROI tips.',
      keywords: ['data analytics Kenya', 'small business analytics', 'business intelligence Kenya', 'data-driven decisions', 'analytics tools Kenya', 'business growth']
    },
    relatedPosts: [1, 2, 4]
  }
];

interface BlogPostPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = blogPosts.find(p => p.slug === slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = blogPosts.filter(p => post.relatedPosts.includes(p.id));

  return (
    <div className="min-h-screen">
      <Navigation />
      <BlogPostClient post={post} relatedPosts={relatedPosts} />
      <Footer />
    </div>
  );
}

// Generate static params for all blog posts
export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

// Generate metadata for SEO
export async function generateMetadata({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = blogPosts.find(p => p.slug === slug);
  
  if (!post) {
    return {
      title: 'Blog Post Not Found | BitWorks Kenya',
      description: 'The requested blog post could not be found.',
    };
  }

  return {
    title: post.seo.title,
    description: post.seo.description,
    keywords: post.seo.keywords.join(', '),
    authors: [{ name: post.author.name }],
    openGraph: {
      title: post.seo.title,
      description: post.seo.description,
      type: 'article',
      locale: 'en_KE',
      siteName: 'BitWorks Kenya',
      publishedTime: post.date,
      authors: [post.author.name],
      tags: post.tags,
    },
    twitter: {
      card: 'summary_large_image',
      title: post.seo.title,
      description: post.seo.description,
      creator: `@${post.author.social.twitter.split('/').pop()}`,
    },
    alternates: {
      canonical: `https://bitworkske.com/blog/${post.slug}`,
    },
  };
}
