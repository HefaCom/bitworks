// lib/products-server.ts
import { runQuery } from './cloudflare-db';
import { resolveAbsoluteUrl } from './site-url';
import {
  FALLBACK_PRODUCTS_MAP,
  ResolvedProduct,
  getProductActionLabel,
  getProductSetupInstructions,
  isValidResourceUrl,
  parseDeliverablesList,
} from './products-catalog';

export async function resolveProductBySlugOrId(
  productId: string,
  baseUrl?: string
): Promise<ResolvedProduct | null> {
  const normalizedId = (productId || '').trim();
  if (!normalizedId) return null;

  let dbProduct: any = null;
  try {
    const bySlug = await runQuery<any>('SELECT * FROM products WHERE slug = ?', [normalizedId]);
    if (bySlug.success && bySlug.results.length > 0) {
      dbProduct = bySlug.results[0];
    } else if (/^\d+$/.test(normalizedId)) {
      const byId = await runQuery<any>('SELECT * FROM products WHERE id = ?', [Number(normalizedId)]);
      if (byId.success && byId.results.length > 0) {
        dbProduct = byId.results[0];
      }
    }
  } catch (err) {
    console.warn('Product database lookup failed, checking fallback catalog:', err);
  }

  const fallback = FALLBACK_PRODUCTS_MAP[dbProduct?.slug || normalizedId] || null;
  if (!dbProduct && !fallback) {
    return null;
  }

  const name = dbProduct?.name || fallback?.name || 'BitWorks Digital Resource';
  const slug = dbProduct?.slug || fallback?.slug || normalizedId;
  const price = Number(dbProduct?.price ?? fallback?.price ?? 0);
  const category = dbProduct?.category || fallback?.category || 'Digital Product';
  const description = dbProduct?.description || fallback?.description || '';
  const shortDescription = dbProduct?.short_description || fallback?.short_description || description;

  const rawFileUrl = (dbProduct?.file_url || '').trim() || fallback?.file_url || '';
  const resolvedUrl = resolveAbsoluteUrl(rawFileUrl, baseUrl);
  const hasValidFileUrl = isValidResourceUrl(resolvedUrl);

  const deliverables = parseDeliverablesList(
    dbProduct?.deliverables && dbProduct.deliverables !== '[]'
      ? dbProduct.deliverables
      : fallback?.deliverables,
    category
  );

  return {
    id: dbProduct?.id ?? fallback?.id,
    name,
    slug,
    price,
    category,
    description,
    shortDescription,
    fileUrl: hasValidFileUrl ? resolvedUrl : '',
    hasValidFileUrl,
    deliverables,
    instructions: getProductSetupInstructions(category, resolvedUrl),
    actionLabel: getProductActionLabel(category, resolvedUrl),
  };
}

