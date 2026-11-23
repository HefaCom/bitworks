// scripts/sync-blog-articles.ts
import fs from 'fs';
import path from 'path';
import { extractFrontmatter } from '../lib/markdown';

const ARTICLES_DIR = path.join(process.cwd(), 'public', 'bitworks-blog-articles');
const DATA_FILE = path.join(process.cwd(), 'app', 'blog', 'data.ts');
const LOCAL_DB_FILE = path.join(process.cwd(), 'local_db.json');

const SLUG_IMAGE_MAP: Record<string, string> = {
  'how-much-does-a-website-cost-in-kenya-2026': '/images/blog_hero/website-design-cost-kenya.jpg',
  'custom-software-development-cost': '/images/blog_hero/custom-software-development-cost.jpg',
  'm-pesa-daraja-api-integration-what-actually-breaks': '/images/blog_hero/mpesa-daraja-api-integration.jpg',
  'startup-mvp-development-guide': '/images/blog_hero/startup-mvp-development.jpg',
  'ecommerce-website-kenya-mpesa': '/images/blog_hero/ecommerce-website-kenya.jpg',
  'business-process-automation-smes': '/images/blog_hero/business-process-automation-smes.jpg',
  'sacco-management-software-kenya': '/images/blog_hero/sacco-management-software-kenya.jpg',
  'ai-chatbot-vs-ai-agent-for-business': '/images/blog_hero/ai-chatbot-vs-ai-agent.jpg',
  'setting-up-google-business-profile-kenyan-business': '/images/blog_hero/google-business-profile-kenya.jpg',
  'mobile-app-vs-pwa': '/images/blog_hero/mobile-app-vs-pwa.jpg',
  'hotel-website-design-kenya-direct-bookings': '/images/blog_hero/hotel-website-design-kenya.jpg',
  'business-intelligence-dashboard-development': '/images/blog_hero/business-intelligence-dashboard.jpg',
};

const CATEGORY_IMAGE_MAP: Record<string, string> = {
  'Web Development': '/images/blog_hero/development.png',
  'Custom Software Development': '/images/blog_hero/development.png',
  'Fintech & Integrations': '/images/blog_hero/insights.png',
  'Product Engineering': '/images/blog_hero/development.png',
  'E-commerce & Retail': '/images/blog_hero/development.png',
  'Automation & Integration': '/images/blog_hero/insights.png',
  'FinTech & Financial Services': '/images/blog_hero/insights.png',
  'AI & Automation': '/images/blog_hero/ai_ml.png',
  'Local SEO & Marketing': '/images/blog_hero/tips.png',
  'Mobile & Web Applications': '/images/blog_hero/development.png',
  'Hospitality & Website Design': '/images/blog_hero/tips.png',
  'Data Analytics & AI': '/images/blog_hero/ai_ml.png',
  'Engineering': '/images/blog_hero/development.png',
  'Insights': '/images/blog_hero/insights.png',
  'Development': '/images/blog_hero/development.png',
  'AI & ML': '/images/blog_hero/ai_ml.png',
  'Tips': '/images/blog_hero/tips.png',
  'Success Stories': '/images/blog_hero/success.png',
};

const AUTHOR_DEFAULT = {
  name: 'Hezron Okoko',
  role: 'Founder & Chief Technology Architect',
  bio: 'Chief Technology Architect at BitWorks. Specializing in high-performance web systems, distributed cloud backends, and fintech payment pipelines.',
  avatar: '/images/team/hezron-okoko.svg',
  social: {
    twitter: 'https://x.com/_hezron__',
    linkedin: 'https://www.linkedin.com/in/hezron-okoko',
    github: 'https://github.com/HefaCom',
  },
};

function computeReadTime(content: string): string {
  const words = content.replace(/<[^>]*>/g, '').trim().split(/\s+/).filter(Boolean).length;
  const mins = Math.max(1, Math.ceil(words / 220));
  return `${mins} min read`;
}

function formatDate(dateStr?: string): string {
  if (!dateStr) return 'Dec 1, 2026';
  try {
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return dateStr;
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  } catch {
    return dateStr;
  }
}

async function run() {
  const files = fs
    .readdirSync(ARTICLES_DIR)
    .filter((f) => f.endsWith('.md') && !f.includes('CHECKLIST') && !f.includes('README'))
    .sort();

  console.log(`Processing ${files.length} markdown articles...`);

  const posts: any[] = [];

  for (let i = 0; i < files.length; i++) {
    const file = files[i];
    const raw = fs.readFileSync(path.join(ARTICLES_DIR, file), 'utf8');
    const { frontmatter, content } = extractFrontmatter(raw);

    const slug = frontmatter.slug || file.replace(/\.md$/, '').replace(/^\d+-/, '');
    const title = frontmatter.title || 'Untitled Article';
    const category = frontmatter.category || 'Insights';
    const publishDate = frontmatter.publish_date || '2026-12-01';
    const formattedDate = formatDate(publishDate);
    const readTime = computeReadTime(content);
    const articleImage = SLUG_IMAGE_MAP[slug] || CATEGORY_IMAGE_MAP[category] || '/images/blog_hero/development.png';
    const categoryImage = articleImage;

    const tags = Array.isArray(frontmatter.tags)
      ? frontmatter.tags
      : typeof frontmatter.tags === 'string'
      ? (frontmatter.tags as string).split(',').map((t) => t.trim())
      : [category];

    const secondaryKeywords = Array.isArray(frontmatter.secondary_keywords)
      ? frontmatter.secondary_keywords
      : [];

    posts.push({
      id: i + 1,
      slug,
      title,
      excerpt: frontmatter.excerpt || '',
      content, // Markdown content
      canonicalUrl: frontmatter.canonical_url || `https://www.bitworkske.com/blog/${slug}`,
      publishDate,
      dateModified: publishDate,
      date: formattedDate,
      readTime,
      views: 1200 + i * 185,
      category,
      categoryImage,
      tags,
      image: articleImage,
      accentColors: { top: '#0047AB', bottom: '#00C896' },
      featured: i === 0 || i === 2,
      targetKeyword: frontmatter.primary_keyword || '',
      primaryKeyword: frontmatter.primary_keyword || '',
      secondaryKeywords,
      searchIntent: frontmatter.search_intent || '',
      market: frontmatter.market || ['Kenya', 'East Africa'],
      seoTitle: frontmatter.seo_title || `${title} | BitWorks`,
      metaTitle: frontmatter.seo_title || `${title} | BitWorks`,
      metaDescription: frontmatter.meta_description || frontmatter.excerpt || '',
      openGraphTitle: frontmatter.open_graph_title || frontmatter.seo_title || title,
      openGraphDescription: frontmatter.open_graph_description || frontmatter.meta_description || frontmatter.excerpt || '',
      featuredImageAlt: frontmatter.featured_image_alt || title,
      featuredImageFilename: frontmatter.featured_image_filename || '',
      reviewRequired: frontmatter.review_required || '',
      author: AUTHOR_DEFAULT,
      author_name: AUTHOR_DEFAULT.name,
      seo: {
        title: frontmatter.seo_title || `${title} | BitWorks`,
        description: frontmatter.meta_description || frontmatter.excerpt || '',
        keywords: [frontmatter.primary_keyword, ...secondaryKeywords, ...tags].filter(Boolean),
      },
      relatedPosts: [(i % 12) + 1, ((i + 1) % 12) + 1, ((i + 2) % 12) + 1].filter((id) => id !== i + 1).slice(0, 3),
    });
  }

  // 1. Generate app/blog/data.ts
  const dataTsContent = `// app/blog/data.ts
// Automatically generated and synchronized with /public/bitworks-blog-articles

export interface BlogPost {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  canonicalUrl?: string;
  canonical_url?: string;
  publishDate?: string;
  publish_date?: string;
  dateModified?: string;
  date_modified?: string;
  targetKeyword?: string;
  primaryKeyword?: string;
  primary_keyword?: string;
  secondaryKeywords?: string[];
  secondary_keywords?: string[];
  searchIntent?: string;
  search_intent?: string;
  market?: string[];
  seoTitle?: string;
  metaTitle?: string;
  meta_title?: string;
  metaDescription?: string;
  meta_description?: string;
  openGraphTitle?: string;
  open_graph_title?: string;
  openGraphDescription?: string;
  open_graph_description?: string;
  featuredImageAlt?: string;
  featured_image_alt?: string;
  featuredImageFilename?: string;
  featured_image_filename?: string;
  reviewRequired?: string;
  review_required?: string;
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
  author_name?: string;
  date: string;
  readTime: string;
  read_time?: string;
  views: number;
  category: string;
  categoryImage: string;
  category_image?: string;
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

export const categoryImages: Record<string, string> = ${JSON.stringify(CATEGORY_IMAGE_MAP, null, 2)};

export const blogPosts: BlogPost[] = ${JSON.stringify(posts, null, 2)};

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}

export function getAllBlogPostSlugs(): string[] {
  return blogPosts.map((p) => p.slug);
}

export function getAllBlogCategories(): string[] {
  const cats = new Set(blogPosts.map((p) => p.category));
  return ['All', ...Array.from(cats)];
}

export function getAllBlogTags(): string[] {
  const tags = new Set<string>();
  blogPosts.forEach((p) => {
    if (Array.isArray(p.tags)) {
      p.tags.forEach((t) => tags.add(t));
    }
  });
  return Array.from(tags);
}
`;

  fs.writeFileSync(DATA_FILE, dataTsContent, 'utf8');
  console.log(`Saved ${posts.length} articles to ${DATA_FILE}`);

  // 2. Synchronize local_db.json
  if (fs.existsSync(LOCAL_DB_FILE)) {
    try {
      const db = JSON.parse(fs.readFileSync(LOCAL_DB_FILE, 'utf8'));
      if (!db.posts) db.posts = [];

      posts.forEach((p) => {
        const existingIdx = db.posts.findIndex((existing: any) => existing.slug === p.slug);
        const dbRow = {
          id: p.id,
          slug: p.slug,
          title: p.title,
          excerpt: p.excerpt,
          content: p.content,
          author_name: p.author.name,
          date: p.date,
          read_time: p.readTime,
          category: p.category,
          category_image: p.categoryImage,
          image: p.image,
          featured: p.featured ? 1 : 0,
          created_at: new Date(p.publishDate).toISOString(),
          status: 'published',
          tags: Array.isArray(p.tags) ? p.tags.join(', ') : p.tags,
          views: p.views,
          meta_title: p.metaTitle,
          meta_description: p.metaDescription,
          canonical_url: p.canonicalUrl,
          primary_keyword: p.primaryKeyword,
          secondary_keywords: JSON.stringify(p.secondaryKeywords),
          search_intent: p.searchIntent,
          market: JSON.stringify(p.market),
          open_graph_title: p.openGraphTitle,
          open_graph_description: p.openGraphDescription,
          featured_image_alt: p.featuredImageAlt,
          date_modified: p.dateModified,
        };

        if (existingIdx !== -1) {
          db.posts[existingIdx] = { ...db.posts[existingIdx], ...dbRow };
        } else {
          db.posts.push(dbRow);
        }
      });

      fs.writeFileSync(LOCAL_DB_FILE, JSON.stringify(db, null, 2), 'utf8');
      console.log(`Synchronized local_db.json with ${posts.length} articles.`);
    } catch (err) {
      console.error('Failed to sync local_db.json:', err);
    }
  }

  console.log('Blog sync complete!');
}

run().catch(console.error);
