import { blogPosts } from '../app/blog/data';

const BACKEND_URL = 'https://bitworks-backend.haoswipe.workers.dev';

async function syncToRemoteBackend() {
  console.log(`[Remote Sync] Fetching existing posts from ${BACKEND_URL}/api/blog...`);
  const res = await fetch(`${BACKEND_URL}/api/blog`);
  if (!res.ok) {
    throw new Error(`Failed to fetch remote blog posts: HTTP ${res.status}`);
  }
  const data = await res.json();
  const remotePosts: any[] = Array.isArray(data.data) ? data.data : [];
  console.log(`[Remote Sync] Found ${remotePosts.length} posts on remote backend.`);

  const remoteSlugMap = new Map<string, any>();
  for (const rp of remotePosts) {
    remoteSlugMap.set(rp.slug, rp);
  }

  let updatedCount = 0;
  let createdCount = 0;

  for (const post of blogPosts) {
    const existing = remoteSlugMap.get(post.slug);

    const payload = {
      title: post.title,
      slug: post.slug,
      excerpt: post.excerpt,
      content: post.content,
      author_name: post.author?.name || 'Hezron Okoko',
      date: post.date,
      read_time: post.readTime,
      category: post.category,
      image: post.image,
      featured: 1,
      status: 'published',
      tags: Array.isArray(post.tags) ? post.tags.join(', ') : post.tags || '',
      meta_title: post.metaTitle || post.title,
      meta_description: post.metaDescription || post.excerpt,
    };

    if (existing) {
      console.log(`[Remote Sync] Updating existing post (ID: ${existing.id}): ${post.slug}...`);
      const putRes = await fetch(`${BACKEND_URL}/api/blog`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: existing.id, ...payload }),
      });
      const putData = await putRes.json();
      if (!putRes.ok || !putData.success) {
        throw new Error(`Failed to update ${post.slug}: ${putData.error || putRes.statusText}`);
      }
      updatedCount++;
    } else {
      console.log(`[Remote Sync] Creating new post: ${post.slug}...`);
      const postRes = await fetch(`${BACKEND_URL}/api/blog`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const postData = await postRes.json();
      if (!postRes.ok || !postData.success) {
        throw new Error(`Failed to create ${post.slug}: ${postData.error || postRes.statusText}`);
      }
      createdCount++;
    }
  }

  console.log(`\n========================================`);
  console.log(`[Remote Sync] Complete!`);
  console.log(`  Updated: ${updatedCount} articles`);
  console.log(`  Created: ${createdCount} articles`);
  console.log(`  Total:   ${updatedCount + createdCount} articles`);
  console.log(`========================================\n`);

  // Final verification
  const verifyRes = await fetch(`${BACKEND_URL}/api/blog`);
  const verifyData = await verifyRes.json();
  const allRemote = Array.isArray(verifyData.data) ? verifyData.data : [];
  console.log(`[Remote Sync Verification] Remote backend now has ${allRemote.length} published articles:`);
  for (const p of allRemote) {
    console.log(`  - [ID: ${p.id}] ${p.slug} (${p.category})`);
  }
}

syncToRemoteBackend().catch((err) => {
  console.error('[Remote Sync Error]', err);
  process.exit(1);
});
