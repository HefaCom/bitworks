export type AdminCrmTab = 'leads' | 'orders' | 'case-studies' | 'blogs' | 'products';

export const ADMIN_ROUTES = {
  login: '/admin',
  register: '/admin/register',
  forgotPassword: '/admin/forgot-password',
  dashboard: '/admin/dashboard',
  crm: '/admin/crm',
  crmTab: (tab: AdminCrmTab) => `/admin/crm?tab=${tab}`,
  blog: '/admin/blog',
  blogNew: '/admin/blog/new',
  blogNewWithImage: (imageUrl: string, alt?: string) => {
    const params = new URLSearchParams({ image: imageUrl });
    if (alt) params.set('alt', alt);
    return `/admin/blog/new?${params.toString()}`;
  },
  blogEdit: (id: string | number) => `/admin/blog/edit/${encodeURIComponent(String(id))}`,
  caseStudies: '/admin/case-studies',
  caseStudyNew: '/admin/case-studies/new',
  caseStudyNewWithImage: (imageUrl: string) =>
    `/admin/case-studies/new?image=${encodeURIComponent(imageUrl)}`,
  caseStudyEdit: (id: string | number) => `/admin/case-studies/edit/${encodeURIComponent(String(id))}`,
  products: '/admin/products',
  productNew: '/admin/products/new',
  productNewWithImage: (imageUrl: string) =>
    `/admin/products/new?image=${encodeURIComponent(imageUrl)}`,
  productEdit: (id: string | number) => `/admin/products/edit/${encodeURIComponent(String(id))}`,
  media: '/admin/media',
  comments: '/admin/comments',
} as const;
