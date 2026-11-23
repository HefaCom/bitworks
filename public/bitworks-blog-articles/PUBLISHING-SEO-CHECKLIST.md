# BitWorks Blog Publishing & SEO Checklist

Use this checklist for each article before it is published and again after it has been indexed.

## 1. Editorial and conversion checks

- [ ] The article answers one clear search intent and is genuinely useful to the intended reader.
- [ ] A technical or subject-matter reviewer has checked accuracy, dates, product names and any regulatory statements.
- [ ] The writer/reviewer and their credentials are accurate and approved.
- [ ] Any figures, testimonials, case studies, savings, delivery promises, certifications or guarantees are supported by evidence and permission.
- [ ] No proprietary client data, API credentials, personal data or confidential screenshots appear in the article.
- [ ] The article explains the business problem, gives actionable guidance and identifies relevant limitations.
- [ ] At least one contextual link points to the most relevant BitWorks service page.
- [ ] At least one contextual link points to a useful related BitWorks article or industry page.
- [ ] One primary CTA appears in the body and a clear final CTA appears at the end.
- [ ] The CTA matches the article's subject. Do not send every reader to a generic homepage if a specific service page is available.
- [ ] The enquiry destination works on mobile and the form/WhatsApp message makes it easy to describe the project.

## 2. On-page SEO checks

- [ ] One clear H1 matches the main topic and search intent.
- [ ] The SEO title is descriptive, concise and distinct from other pages.
- [ ] The meta description accurately summarises the article and explains why it is useful; it is not stuffed with keywords.
- [ ] The primary keyword is used naturally in the title/H1, introduction and at least one relevant subheading where appropriate.
- [ ] Related terms and entities appear naturally where they help explain the subject.
- [ ] Headings form a logical hierarchy (H1, H2, H3); there are no heading jumps used only for styling.
- [ ] The URL is short, descriptive and stable.
- [ ] Paragraphs are readable, tables are genuinely useful and lists are used for steps/checklists.
- [ ] Internal link text is descriptive (avoid repeated "click here").
- [ ] External factual claims point to authoritative sources, prioritising official documentation and primary references.
- [ ] The page has a useful excerpt for blog cards and social sharing.
- [ ] The article is original and has been reviewed; do not publish unedited mass-generated text.

## 3. Existing articles and canonical URLs

The website-cost, M-Pesa and Google Business Profile pieces already exist. Update those pages in place and keep their canonical URLs unless an explicit migration is planned. Do not publish a second article with the same intent and merely change the year or title.

For new posts:

- [ ] Confirm the slug is not already used.
- [ ] Set the canonical URL to the final live URL.
- [ ] Add the new URL to the XML sitemap through the CMS or website build.
- [ ] Update relevant older posts to link to the new article after it is live.
- [ ] Check for accidental duplicate title/meta descriptions.

## 4. Image and accessibility checks

- [ ] Use a relevant original, licensed or properly permitted image.
- [ ] Export a lightweight WebP or AVIF where supported by the site.
- [ ] Prepare a representative 16:9 image plus any CMS-required square/social variants.
- [ ] Use a descriptive filename (the suggested filename is in each article's front matter).
- [ ] Write factual alt text that describes the image's purpose; do not keyword-stuff it.
- [ ] Do not use fabricated logos, fake payment confirmations, fake client dashboards or unapproved client screenshots.
- [ ] Compress images, set dimensions and use responsive image handling.
- [ ] Ensure text and controls remain accessible when images fail to load.

## 5. Technical SEO and page experience

- [ ] Page returns HTTP 200 and is not blocked by `robots.txt` or a `noindex` directive.
- [ ] Canonical tag points to the intended preferred URL.
- [ ] The page is linked from the blog listing and is reachable through normal crawlable HTML links.
- [ ] XML sitemap contains the canonical URL and is submitted/available in Search Console.
- [ ] Page has a unique HTML `<title>` and meta description.
- [ ] Social preview tags (Open Graph and, if used, X/Twitter card) use the correct title, description and image.
- [ ] Blog layout works on mobile and desktop.
- [ ] Core Web Vitals and loading performance are checked; lazy-load below-the-fold images without delaying the main hero image unnecessarily.
- [ ] Forms, buttons, mail links and WhatsApp links work.
- [ ] Redirects are configured for any intentionally changed URL; avoid redirect chains.
- [ ] Page does not expose private app routes, test content or internal environment details.

## 6. Structured data recommendation

Use `BlogPosting` (or `Article`) structured data that matches the visible article and the actual page metadata. Add `BreadcrumbList` if the site displays a corresponding breadcrumb trail. Google says Article structured data can help it understand article title, images and dates; structured data does not guarantee a rich result or ranking improvement.

The site/CMS should generate values dynamically. Adapt this example rather than copying placeholder values literally:

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "headline": "{{ARTICLE_TITLE}}",
  "description": "{{META_DESCRIPTION}}",
  "image": [
    "{{ABSOLUTE_FEATURED_IMAGE_URL_16_9}}"
  ],
  "datePublished": "{{ACTUAL_PUBLISHED_ISO_DATETIME}}",
  "dateModified": "{{ACTUAL_LAST_MODIFIED_ISO_DATETIME}}",
  "author": {
    "@type": "Person",
    "name": "{{ACTUAL_AUTHOR_NAME}}"
  },
  "publisher": {
    "@type": "Organization",
    "name": "BitWorks",
    "url": "https://www.bitworkske.com/"
  },
  "mainEntityOfPage": {
    "@type": "WebPage",
    "@id": "{{FINAL_CANONICAL_URL}}"
  }
}
</script>
```

Optional breadcrumb template:

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": "https://www.bitworkske.com/"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Blog",
      "item": "https://www.bitworkske.com/blog"
    },
    {
      "@type": "ListItem",
      "position": 3,
      "name": "{{ARTICLE_TITLE}}",
      "item": "{{FINAL_CANONICAL_URL}}"
    }
  ]
}
</script>
```

Do not invent author profiles, publication dates, images, publisher logos or review ratings. Add only properties that accurately describe the visible page. Test the output with Google's [Rich Results Test](https://search.google.com/test/rich-results) and inspect the page in Search Console.

The articles include FAQ sections because they help readers and cover common long-tail questions. Do **not** promise FAQ rich results: Google currently limits FAQ rich-result visibility to well-known authoritative government and health websites. Include FAQ structured data only if it is valid, policy-compliant and useful for a supported search feature; visible FAQs do not require FAQ schema.

## 7. Search Console and analytics measurement

Before publishing, confirm the site has Google Search Console and an analytics setup. After publishing:

- [ ] Inspect the canonical URL in Search Console.
- [ ] Request indexing where appropriate; this is not a guarantee or a substitute for crawlable internal links.
- [ ] Monitor impressions, clicks, average position and query mix for the article.
- [ ] Segment branded and non-branded queries where possible.
- [ ] Track organic sessions and engagement in the analytics platform.
- [ ] Track service-page visits and project enquiry submissions.
- [ ] Tag CTA links with UTMs or capture the original landing page in the enquiry record.
- [ ] Track WhatsApp clicks and form submissions as distinct events.
- [ ] Review results after 28, 60 and 90 days; revise only when data or new evidence justifies it.

Suggested events (adapt names to your analytics implementation):

- `blog_cta_click`
- `blog_service_link_click`
- `whatsapp_click`
- `project_form_start`
- `project_form_submit`
- `consultation_booking_click`

Capture the article path, CTA placement and destination as event parameters. Do not send personal information, email addresses, phone numbers or message contents to analytics event parameters.

## 8. Reusable article promotion checklist

For each article, prepare:

- One LinkedIn post from the founder/author profile.
- One LinkedIn post from the BitWorks company page.
- One Facebook post aimed at the article's market.
- One 5–7 slide educational carousel.
- One 45–90 second short video answering one question from the article.
- One email newsletter summary, where a permission-based list exists.
- One Google Business Profile update only when the topic is relevant to customers and complies with profile rules.

Use each channel's native format and add a link to the full guide. Do not copy the article verbatim into every channel.

## 9. Official SEO and technical references

- [Google Search Essentials](https://developers.google.com/search/docs/essentials).
- [Google SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide).
- [Creating helpful, reliable, people-first content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content).
- [Influencing title links in Google Search](https://developers.google.com/search/docs/appearance/title-link).
- [Article structured data](https://developers.google.com/search/docs/appearance/structured-data/article).
- [Breadcrumb structured data](https://developers.google.com/search/docs/appearance/structured-data/breadcrumb).
- [Tips to improve local ranking](https://support.google.com/business/answer/7091).

## Final publishing rule

Publish only after a human reviewer confirms accuracy, the final URL and image are in place, the CTA works, all links resolve and the technical SEO checks pass. SEO is an ongoing process; no article can guarantee a particular ranking, amount of traffic or number of leads.
