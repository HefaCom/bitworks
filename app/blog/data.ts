export interface BlogPost {
    id: number;
    slug: string;
    title: string;
    excerpt: string;
    content: string;
    targetKeyword?: string;
    author: {
        name: string;
        role: string;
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
    categoryImage: string;
    tags: string[];
    image: string;
    accentColors: { top: string; bottom: string };
    featured: boolean;
    seo: {
        title: string;
        description: string;
        keywords: string[];
    };
    relatedPosts: number[];
}

export const categoryImages: Record<string, string> = {
    'Web Development': '/images/blog_hero/development.png',
    'Fintech & Integrations': '/images/blog_hero/insights.png',
    'Local SEO & Marketing': '/images/blog_hero/tips.png',
    'Insights': '/images/blog_hero/insights.png',
    'Development': '/images/blog_hero/development.png',
    'AI & ML': '/images/blog_hero/ai_ml.png',
};

export const blogPosts: BlogPost[] = [
    {
        id: 1,
        slug: 'how-much-does-a-website-cost-in-kenya-2026',
        title: 'How Much Does a Website Cost in Kenya in 2026? A Complete Engineering Guide',
        excerpt: 'A realistic, transparent breakdown of website design and custom development costs in Kenya — comparing basic business sites, corporate platforms, and custom web applications.',
        targetKeyword: 'website cost in Kenya',
        content: `
      <h2>Introduction: The Real Cost of Building a Website in Kenya</h2>
      <p>If you request website quotes from five different developers in Nairobi, you will likely receive five drastically different numbers—ranging from <strong>KSh 15,000</strong> from a freelance WordPress installer to <strong>KSh 850,000+</strong> from an established digital engineering agency. This disparity creates immense confusion for business owners, startup founders, and procurement committees.</p>
      
      <p>The truth is simple: a website is not a commoditized product. The cost depends entirely on whether you are purchasing a generic pre-made template that takes three hours to configure, or engineering a bespoke, high-performance web platform built with custom code (such as Next.js, React, and TypeScript) that loads under 1 second, ranks organically on Google, and converts visitors into paying customers.</p>

      <h2>1. What Determines the Cost of a Website in Kenya?</h2>
      <p>Before looking at exact numbers, it is vital to understand the primary architectural variables that drive development effort and cost:</p>
      <ul>
        <li><strong>Architecture &amp; Technology Stack:</strong> Pre-built CMS templates (WordPress, Wix) have low initial build costs but high maintenance overhead and vulnerability to plugin bloat. Modern decoupled architectures (Next.js, Tailwind CSS, headless CMS, serverless APIs) require higher engineering skill upfront but deliver near-instant loading, zero database bloat, and enterprise security.</li>
        <li><strong>UI/UX Design Fidelity:</strong> Off-the-shelf templates look generic and unpolished. Custom Figma UI/UX prototyping tailored to your target audience and brand guidelines requires substantial research, wireframing, and iterative user testing.</li>
        <li><strong>E-Commerce &amp; Payment Gateway Integrations:</strong> A static informational site is straightforward. Once you introduce automated M-Pesa Daraja STK push, credit card processing (Stripe, Pesapal, Flutterwave), inventory sync, and real-time SMS receipts (Twilio, Africa's Talking), backend complexity increases significantly.</li>
        <li><strong>On-Page Technical SEO &amp; Core Web Vitals:</strong> Ensuring your site achieves a 95+ Google Lighthouse score, structured schema data, optimized OpenGraph cards, and fast mobile indexing requires disciplined engineering.</li>
      </ul>

      <h2>2. Annual Fixed Costs: Domains, Cloud Infrastructure, and SSL</h2>
      <p>Every website incurs non-negotiable operational infrastructure costs that must be renewed annually:</p>
      
      <table>
        <thead>
          <tr>
            <th>Infrastructure Component</th>
            <th>Provider / Type</th>
            <th>Typical Annual Cost (KES)</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Domain Name</strong></td>
            <td><code>.co.ke</code> (KeNIC licensed registrar)</td>
            <td>KSh 900 – KSh 2,500 / year</td>
          </tr>
          <tr>
            <td><strong>International Domain</strong></td>
            <td><code>.com</code>, <code>.io</code>, <code>.ai</code></td>
            <td>KSh 1,800 – KSh 8,500 / year</td>
          </tr>
          <tr>
            <td><strong>Cloud Hosting &amp; CDN</strong></td>
            <td>Vercel, AWS CloudFront, or DigitalOcean</td>
            <td>KSh 12,000 – KSh 60,000 / year</td>
          </tr>
          <tr>
            <td><strong>Enterprise SSL Certificate</strong></td>
            <td>Automated Let's Encrypt / Cloudflare SSL</td>
            <td>KSh 0 (Free via modern cloud DNS)</td>
          </tr>
          <tr>
            <td><strong>Business Email Suite</strong></td>
            <td>Google Workspace or Microsoft 365 (per user)</td>
            <td>KSh 9,000 – KSh 18,000 / user / year</td>
          </tr>
        </tbody>
      </table>

      <h2>3. Pricing Tiers Breakdown (2026 Kenyan Market Rates)</h2>

      <h3>Tier A: Starter Business Informational Website (KSh 35,000 – KSh 75,000)</h3>
      <p><strong>Ideal for:</strong> Solo consultants, boutique law offices, local clinics, and small trade services that need a credible online presence.</p>
      <ul>
        <li>5 to 8 responsive pages (Home, About, Services, Portfolio/Gallery, Contact).</li>
        <li>Clean mobile-optimized layout with interactive WhatsApp click-to-chat.</li>
        <li>Google Maps embed and basic on-page metadata.</li>
        <li>Turnaround time: 1 to 2 weeks.</li>
      </ul>

      <h3>Tier B: High-Performance Corporate &amp; Lead-Generation Portal (KSh 80,000 – KSh 220,000)</h3>
      <p><strong>Ideal for:</strong> Growing SMEs, established B2B firms, financial advisory practices, and high-ticket service companies competing in competitive markets.</p>
      <ul>
        <li>10 to 25 bespoke pages with tailored Figma design system.</li>
        <li>Built on modern web frameworks (Next.js / React) with sub-second page loads.</li>
        <li>Full technical SEO architecture, semantic schema markup, and blog/resource directory.</li>
        <li>Dynamic lead-capture workflows integrated with HubSpot, Mailchimp, or direct email routing.</li>
        <li>Turnaround time: 3 to 5 weeks.</li>
      </ul>

      <h3>Tier C: Custom Web Applications &amp; M-Pesa E-Commerce (KSh 250,000 – KSh 850,000+)</h3>
      <p><strong>Ideal for:</strong> Digital startups, SACCO platforms, e-commerce retailers, healthcare booking systems, and logistics dashboards.</p>
      <ul>
        <li>Full-stack architecture with relational or document databases (PostgreSQL, MongoDB).</li>
        <li>Automated M-Pesa Daraja STK Push, Paybill/Till instant validation, and automated receipts.</li>
        <li>Multi-tier user authentication, role-based access control (RBAC), and customer dashboards.</li>
        <li>High-concurrency cloud deployments on AWS or Google Cloud with 99.9% SLA guarantees.</li>
        <li>Turnaround time: 6 to 12 weeks.</li>
      </ul>

      <h2>4. Hidden Costs to Watch Out For</h2>
      <p>When reviewing web agency proposals in Kenya, verify whether the following critical items are included or billed as unexpected add-ons:</p>
      <ul>
        <li><strong>Copywriting &amp; Content Creation:</strong> Many budget agencies require you to submit all final copy. If you need professional technical copy and conversion-rate optimization, budget an additional KSh 15,000 to KSh 40,000.</li>
        <li><strong>Maintenance &amp; Security Patching:</strong> Websites are living software. Security patches, framework dependency updates, and automated daily backups typically cost between KSh 5,000 and KSh 25,000 monthly.</li>
        <li><strong>Payment Gateway Merchant Onboarding:</strong> Safaricom Daraja API requires a registered business certificate, KRA PIN, and formal compliance review. Ensure your developer handles the technical portal configuration.</li>
      </ul>

      <h2>5. How to Evaluate a Web Development Agency</h2>
      <p>Before signing a contract or paying a deposit, demand clear answers to these three engineering questions:</p>
      <ol>
        <li><strong>Do I own 100% of the source code and domain?</strong> (Never allow an agency to hold your domain or GitHub repository hostage under their private account).</li>
        <li><strong>What is the guaranteed Google PageSpeed score on mobile?</strong> (A score below 80 on mobile will directly hurt your Google ranking and ad conversion rates).</li>
        <li><strong>What is the formal warranty and post-launch bug-fix policy?</strong> (Insist on a minimum 30 to 60-day post-launch warranty covering any defects at zero additional charge).</li>
      </ol>
    `,
        author: {
            name: 'Hezron Okoko',
            role: 'Founder & Chief Technology Architect',
            bio: 'Chief Technology Architect at BitWorks. Specializing in high-performance web systems, distributed cloud backends, and fintech payment pipelines.',
            avatar: '/images/team/hezron-okoko.svg',
            social: {
                twitter: 'https://x.com/_hezron__',
                linkedin: 'https://www.linkedin.com/in/hezron-okoko',
                github: 'https://github.com/HefaCom'
            }
        },
        date: 'January 15, 2026',
        readTime: '6 min read',
        views: 1420,
        category: 'Web Development',
        categoryImage: categoryImages['Web Development'],
        tags: ['Web Development', 'Website Cost Kenya', 'Small Business Kenya', 'Next.js', 'Pricing'],
        image: '/images/blog_hero/development.png',
        accentColors: { top: '#0047AB', bottom: '#00C896' },
        featured: true,
        seo: {
            title: 'How Much Does a Website Cost in Kenya in 2026? | BitWorks',
            description: 'Realistic breakdown of website development costs in Kenya for 2026. Compare starter sites, corporate portals, and custom M-Pesa web applications.',
            keywords: ['website cost Kenya', 'how much to build website Kenya', 'web design pricing Nairobi', 'ecommerce website cost Kenya']
        },
        relatedPosts: [2, 3]
    },
    {
        id: 2,
        slug: 'm-pesa-daraja-api-integration-what-actually-breaks',
        title: 'M-Pesa Daraja API Integration: What Actually Breaks in Production',
        excerpt: 'Real-world lessons from engineering automated M-Pesa checkouts: handling STK push timeouts, serverless callback drops, and webhook idempotency.',
        targetKeyword: 'M-Pesa Daraja API integration Kenya',
        content: `
      <h2>Introduction: Why Daraja Integrations Fail in Production</h2>
      <p>Almost any developer can follow Safaricom's Daraja sandbox documentation and trigger a test STK push that returns <code>ResponseCode: 0</code>. However, the gap between a demo sandbox script and a production checkout processing thousands of transactions during peak hours is vast.</p>

      <p>In live Kenyan e-commerce, hospitality, and fintech environments, network latency fluctuates, Safaricom's callback gateways experience queue spikes, users delay typing their PINs, and edge serverless runtimes terminate before webhooks arrive. When a payment gateway drops even 3% of callbacks, customers get debited without receiving their goods, generating support tickets and chargeback disputes.</p>

      <h2>1. The Architecture of Modern Daraja Integrations (2026)</h2>
      <p>Safaricom's Daraja 3.0 API suite offers multiple entry points depending on the transaction flow:</p>
      <ul>
        <li><strong>Lipa na M-Pesa Online (Express STK Push):</strong> The customer enters their phone number; a prompt appears automatically on their handset asking for their PIN. This provides the highest conversion rate for mobile and desktop checkout.</li>
        <li><strong>Customer to Business (C2B):</strong> The customer manually navigates to M-Pesa, enters your Paybill or Till number, and inputs an Account Reference. Your server must validate the transaction via a Confirmation URL.</li>
        <li><strong>Business to Customer (B2C):</strong> Used for automated salary payouts, dividend distribution, and loan disbursements directly into customer mobile wallets.</li>
      </ul>

      <h2>2. Failure Point 1: Callback URL Timeouts and Serverless Cold Starts</h2>
      <p>The most common production issue with STK Push involves the asynchronous Callback URL. When a customer inputs their PIN, Safaricom sends an HTTP POST request containing the payment result (including <code>MpesaReceiptNumber</code> and <code>Amount</code>) to your registered endpoint.</p>

      <p><strong>The Gotcha:</strong> Safaricom enforces a strict <strong>5-second connection timeout</strong> on callbacks. If your callback endpoint runs on a serverless function (AWS Lambda, Vercel Serverless, Google Cloud Functions) experiencing a cold start, or if your database connection pool is saturated, the endpoint may take 5.2 seconds to respond. Safaricom marks the callback as failed and does not always retry immediately.</p>

      <p><strong>The Engineering Solution:</strong> Decouple webhook receipt from transaction processing. Your webhook endpoint should:</p>
      <ol>
        <li>Immediately acknowledge Safaricom with an HTTP 200 JSON payload: <code>{"ResultCode": 0, "ResultDesc": "Accepted"}</code> within 300 milliseconds.</li>
        <li>Push the raw webhook payload into an asynchronous message queue (Redis BullMQ, AWS SQS, or Cloud Tasks).</li>
        <li>Allow background workers to reconcile account balances, update order states, and trigger SMS confirmations reliably.</li>
      </ol>

      <h2>3. Failure Point 2: Duplicate Callbacks and Idempotency Keys</h2>
      <p>Due to intermittent cellular network retries between base stations, Safaricom's infrastructure frequently re-transmits the exact same callback payload two or three times within a 60-second window.</p>

      <p>If your backend naive logic increments user balances or triggers order fulfillment upon every webhook receipt, you will credit customer accounts multiple times for a single payment.</p>

      <p><strong>The Engineering Solution:</strong> Enforce strict database idempotency:</p>
      <ul>
        <li>Create a unique constraint on <code>mpesa_receipt_number</code> in your payments table.</li>
        <li>Use database transactions with row-level locking (<code>SELECT ... FOR UPDATE</code> in PostgreSQL) or an atomic Redis lock keyed to <code>CheckoutRequestID</code>.</li>
        <li>If a callback arrives with a <code>MpesaReceiptNumber</code> that has already been marked as <code>COMPLETED</code>, log the duplicate event and safely exit.</li>
      </ul>

      <h2>4. Failure Point 3: Client-Side Polling vs. WebSockets</h2>
      <p>Once a user clicks "Pay with M-Pesa" on your website, what does the browser show while they reach for their phone? Leaving the user staring at a frozen button leads to cart abandonment.</p>

      <p><strong>The Solution:</strong> Implement a dual-channel status monitor:</p>
      <ul>
        <li><strong>Short-Polling (Fallback):</strong> Poll an internal status endpoint every 2 seconds for a maximum of 45 seconds using exponential backoff.</li>
        <li><strong>WebSockets / SSE (Optimal):</strong> Keep an open channel that pushes an immediate <code>PAYMENT_CONFIRMED</code> event to the browser the millisecond your webhook worker processes the receipt.</li>
        <li><strong>User Cancel Detection:</strong> Safaricom returns <code>ResultCode: 1032</code> if the user actively cancels the prompt. Handle this immediately by offering a "Retry with M-Pesa" or "Pay via Card" option instead of timing out silently.</li>
      </ul>

      <h2>5. Production Best Practices Checklist</h2>
      <ul>
        <li><strong>Valid Public SSL:</strong> Daraja strictly rejects self-signed certificates and broken intermediate CA chains. Ensure your SSL certificate has valid TrustStore roots.</li>
        <li><strong>IP Whitelisting &amp; Secret Rotation:</strong> Store your Consumer Key, Consumer Secret, and Passkey in secure environment vaults (AWS Secrets Manager, Doppler), never hardcoded in Git.</li>
        <li><strong>Automated Query Reconciliation Job:</strong> Run a recurring cron task (every 5 minutes) querying <code>/mpesa/stkpushquery/v1/query</code> for any transactions stuck in <code>PENDING</code> for longer than 60 seconds to resolve edge-case network dropouts.</li>
      </ul>
    `,
        author: {
            name: 'Hezron Okoko',
            role: 'Founder & Chief Technology Architect',
            bio: 'Chief Technology Architect at BitWorks. Specializing in high-performance web systems, distributed cloud backends, and fintech payment pipelines.',
            avatar: '/images/team/hezron-okoko.svg',
            social: {
                twitter: 'https://x.com/_hezron__',
                linkedin: 'https://www.linkedin.com/in/hezron-okoko',
                github: 'https://github.com/HefaCom'
            }
        },
        date: 'February 3, 2026',
        readTime: '8 min read',
        views: 2150,
        category: 'Fintech & Integrations',
        categoryImage: categoryImages['Fintech & Integrations'],
        tags: ['M-Pesa API', 'Daraja API', 'Fintech Kenya', 'Node.js', 'Web Development', 'Payment Gateways'],
        image: '/images/blog_hero/insights.png',
        accentColors: { top: '#00C896', bottom: '#0047AB' },
        featured: true,
        seo: {
            title: 'M-Pesa Daraja API Integration: What Actually Breaks | BitWorks',
            description: 'Engineering guide to M-Pesa Daraja API integration. Fix STK push timeouts, webhook callback issues, and transaction reconciliation in production.',
            keywords: ['M-Pesa Daraja API integration', 'STK push timeout Kenya', 'Daraja callback handling', 'M-Pesa checkout developer guide']
        },
        relatedPosts: [1, 3]
    },
    {
        id: 3,
        slug: 'setting-up-google-business-profile-kenyan-business',
        title: 'Setting Up a Google Business Profile for a Kenyan Business: The Local SEO Playbook',
        excerpt: 'A step-by-step local SEO guide for Kenyan businesses to claim, verify, and dominate the Google Maps 3-pack in Nairobi, Mombasa, and across East Africa.',
        targetKeyword: 'Google Business Profile Kenya',
        content: `
      <h2>Introduction: Why Google Business Profile Dominates Kenyan Commerce</h2>
      <p>When consumers in Nairobi search for high-intent services like <em>"commercial litigation lawyer Upper Hill"</em>, <em>"pediatrician near Westlands"</em>, or <em>"custom software development company Nairobi"</em>, Google displays the <strong>Google Maps 3-Pack</strong> before any organic search results. In fact, over 65% of mobile search clicks go directly to these top three map listings.</p>

      <p>Despite this massive commercial advantage, hundreds of Kenyan businesses either leave their Google Business Profile unverified, misconfigure their address, or commit keyword stuffing penalties that trigger account suspension. This engineering guide outlines the exact, verified playbook to claim, optimize, and rank your profile sustainably.</p>

      <h2>1. Step-by-Step: Claiming Your Profile in Kenya Without Penalties</h2>
      <p>Follow these precise steps when registering your business profile:</p>
      <ul>
        <li><strong>Business Name Fidelity:</strong> Use your real legal trading name (e.g., <em>"BitWorks Technology"</em>). Never append keyword spam like <em>"BitWorks - Best Cheap Web Design in Nairobi Kenya"</em>. Google's algorithmic spam filters actively suspend profiles with spammy suffixes.</li>
        <li><strong>Primary Category Selection:</strong> Your primary category carries 60% of your ranking weight. If you build digital products, choose <em>"Software Company"</em> rather than generic <em>"Consultant"</em>. You can add up to 9 secondary categories later.</li>
        <li><strong>Physical Office vs. Service Area:</strong> If customers visit your physical office in Westlands or Kilimani, specify your exact building, floor, and suite number. If you are a mobile service operating across Nairobi County without public walk-in premises, designate your profile as a <em>Service Area Business (SAB)</em> to avoid physical address flags.</li>
      </ul>

      <h2>2. Navigating Kenyan Verification in 2026: Video Verification</h2>
      <p>Postal postcard verification in Kenya is historically unreliable due to postal delays. Today, Google primarily requires <strong>Video Verification</strong> for Kenyan businesses.</p>
      <p>To pass video verification on the first attempt without rejection, record a continuous, unedited 90-second video displaying three things:</p>
      <ol>
        <li><strong>Location Proof:</strong> Start outside your building. Capture street signage, exterior building names, and recognizable nearby landmarks.</li>
        <li><strong>Business Equipment &amp; Operations:</strong> Unlock the office door, walk into your workspace, show employee workstations, server racks, or development hardware.</li>
        <li><strong>Proof of Management:</strong> Display business registration certificates from the Business Registration Service (BRS), your KRA PIN certificate, or access to your office admin dashboard on a laptop.</li>
      </ol>

      <h2>3. Exact NAP Consistency (Name, Address, Phone)</h2>
      <p>Google evaluates web trust by cross-referencing your business citations across the internet:</p>
      <ul>
        <li><strong>Phone Number Formatting:</strong> Format your phone number consistently as international E.164 (e.g., <code>+254 707 615 535</code>) across your website footer, Google Profile, LinkedIn company page, and directory listings.</li>
        <li><strong>Address Matching:</strong> Ensure the building name, street name, and city match your website's contact page schema markup exactly down to the letter.</li>
      </ul>

      <h2>4. Ranking Signals: How to Dominate the Local 3-Pack</h2>
      <p>Once verified, your profile ranks based on three algorithmic pillars: <strong>Relevance, Distance, and Prominence</strong>.</p>
      <ul>
        <li><strong>Weekly Google Updates:</strong> Publish weekly mini-posts highlighting recent project launches, case studies, or company news. Profiles with active weekly updates receive 4x more impressions.</li>
        <li><strong>High-Resolution Geotagged Photos:</strong> Upload authentic photos of your team, office environment, and engineering workstations. Avoid stock photography—Google's Vision AI recognizes stock images and demotes them.</li>
        <li><strong>Product &amp; Service Cataloging:</strong> Populate the "Services" tab with transparent descriptions, deliverables, and starting prices matching your main website offerings.</li>
      </ul>

      <h2>5. How to Collect Authentic Customer Reviews Ethically</h2>
      <p>Review velocity and review sentiment are paramount ranking factors. Create a direct Google review short-link (e.g., <code>https://g.page/r/.../review</code>) and integrate it into your post-project delivery milestone workflow.</p>
      <p>Always respond to every review—both positive and critical—within 24 hours. Thoughtful responses demonstrate active customer service and signal algorithmic vitality to Google's ranking crawlers.</p>
    `,
        author: {
            name: 'Hezron Okoko',
            role: 'Founder & Chief Technology Architect',
            bio: 'Chief Technology Architect at BitWorks. Specializing in high-performance web systems, distributed cloud backends, and fintech payment pipelines.',
            avatar: '/images/team/hezron-okoko.svg',
            social: {
                twitter: 'https://x.com/_hezron__',
                linkedin: 'https://www.linkedin.com/in/hezron-okoko',
                github: 'https://github.com/HefaCom'
            }
        },
        date: 'March 1, 2026',
        readTime: '5 min read',
        views: 1890,
        category: 'Local SEO & Marketing',
        categoryImage: categoryImages['Local SEO & Marketing'],
        tags: ['Google Business Profile', 'Local SEO Kenya', 'Google Maps Nairobi', 'Digital Marketing', 'SEO Strategy'],
        image: '/images/blog_hero/tips.png',
        accentColors: { top: '#FFD700', bottom: '#0047AB' },
        featured: true,
        seo: {
            title: 'Setting Up a Google Business Profile for a Kenyan Business | BitWorks',
            description: 'Step-by-step engineering guide to claiming and ranking a Google Business Profile in Kenya. Dominate the Nairobi Map Pack and drive enterprise leads.',
            keywords: ['Google Business Profile Kenya', 'Google My Business Nairobi', 'local SEO Kenya', 'Google Maps ranking Nairobi']
        },
        relatedPosts: [1, 2]
    }
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
    return blogPosts.find(p => p.slug === slug);
}

export function getAllBlogPostSlugs(): string[] {
    return blogPosts.map(p => p.slug);
}

export function getAllBlogCategories(): string[] {
    const cats = new Set(blogPosts.map(p => p.category));
    return ['All', ...Array.from(cats)];
}

export function getAllBlogTags(): string[] {
    const tags = new Set<string>();
    blogPosts.forEach(p => {
        if (Array.isArray(p.tags)) {
            p.tags.forEach(t => tags.add(t));
        }
    });
    return Array.from(tags);
}
