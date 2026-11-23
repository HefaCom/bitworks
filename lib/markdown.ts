// lib/markdown.ts

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function isSafeUrl(url: string): boolean {
  const trimmed = url.trim().toLowerCase();
  if (!trimmed) return false;
  if (trimmed.startsWith('javascript:') || trimmed.startsWith('vbscript:') || trimmed.startsWith('data:text/html')) {
    return false;
  }
  return true;
}

export function slugifyHeading(text: string): string {
  return text
    .replace(/<[^>]*>/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export interface ParsedFrontmatter {
  title?: string;
  slug?: string;
  canonical_url?: string;
  canonicalUrl?: string;
  publication_action?: string;
  publish_date?: string;
  publishDate?: string;
  date_modified?: string;
  dateModified?: string;
  category?: string;
  market?: string[];
  search_intent?: string;
  searchIntent?: string;
  primary_keyword?: string;
  primaryKeyword?: string;
  targetKeyword?: string;
  secondary_keywords?: string[];
  secondaryKeywords?: string[];
  seo_title?: string;
  seoTitle?: string;
  meta_title?: string;
  metaTitle?: string;
  meta_description?: string;
  metaDescription?: string;
  excerpt?: string;
  open_graph_title?: string;
  openGraphTitle?: string;
  open_graph_description?: string;
  openGraphDescription?: string;
  featured_image_filename?: string;
  featuredImageFilename?: string;
  featured_image_alt?: string;
  featuredImageAlt?: string;
  featured_image_brief?: string;
  author?: string;
  review_required?: string;
  tags?: string[];
  status?: 'draft' | 'published';
  featured?: boolean;
  [key: string]: any;
}

function parseYamlValue(raw: string): any {
  const val = raw.trim();
  if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
    return val.slice(1, -1);
  }
  if (val.startsWith('[') && val.endsWith(']')) {
    return val
      .slice(1, -1)
      .split(',')
      .map((s) => {
        let trimmed = s.trim();
        if ((trimmed.startsWith('"') && trimmed.endsWith('"')) || (trimmed.startsWith("'") && trimmed.endsWith("'"))) {
          trimmed = trimmed.slice(1, -1);
        }
        return trimmed;
      })
      .filter(Boolean);
  }
  if (val === 'true') return true;
  if (val === 'false') return false;
  if (!isNaN(Number(val)) && val !== '') return Number(val);
  return val;
}

export function extractFrontmatter(rawContent: string): { frontmatter: ParsedFrontmatter; content: string } {
  if (!rawContent || !rawContent.startsWith('---')) {
    return { frontmatter: {}, content: rawContent || '' };
  }

  const endIdx = rawContent.indexOf('\n---', 3);
  if (endIdx === -1) {
    return { frontmatter: {}, content: rawContent };
  }

  const yamlBlock = rawContent.slice(3, endIdx).trim();
  const content = rawContent.slice(endIdx + 4).trim();
  const frontmatter: ParsedFrontmatter = {};

  const lines = yamlBlock.split('\n');
  let currentKey: string | null = null;
  let currentArray: string[] | null = null;

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;

    if (line.startsWith('  - ') || line.startsWith('    - ')) {
      if (currentKey && currentArray) {
        let itemVal = trimmed.replace(/^-\s*/, '');
        if ((itemVal.startsWith('"') && itemVal.endsWith('"')) || (itemVal.startsWith("'") && itemVal.endsWith("'"))) {
          itemVal = itemVal.slice(1, -1);
        }
        currentArray.push(itemVal);
        continue;
      }
    }

    const colonIdx = line.indexOf(':');
    if (colonIdx !== -1) {
      if (currentKey && currentArray) {
        (frontmatter as any)[currentKey] = currentArray;
        currentKey = null;
        currentArray = null;
      }
      const key = line.slice(0, colonIdx).trim();
      const rawVal = line.slice(colonIdx + 1).trim();

      if (!rawVal) {
        currentKey = key;
        currentArray = [];
      } else {
        (frontmatter as any)[key] = parseYamlValue(rawVal);
      }
    }
  }

  if (currentKey && currentArray) {
    (frontmatter as any)[currentKey] = currentArray;
  }

  // Canonicalize normalized camelCase aliases
  if (frontmatter.canonical_url && !frontmatter.canonicalUrl) frontmatter.canonicalUrl = frontmatter.canonical_url;
  if (frontmatter.publish_date && !frontmatter.publishDate) frontmatter.publishDate = frontmatter.publish_date;
  if (frontmatter.primary_keyword && !frontmatter.primaryKeyword) frontmatter.primaryKeyword = frontmatter.primary_keyword;
  if (frontmatter.primary_keyword && !frontmatter.targetKeyword) frontmatter.targetKeyword = frontmatter.primary_keyword;
  if (frontmatter.secondary_keywords && !frontmatter.secondaryKeywords) frontmatter.secondaryKeywords = frontmatter.secondary_keywords;
  if (frontmatter.search_intent && !frontmatter.searchIntent) frontmatter.searchIntent = frontmatter.search_intent;
  if (frontmatter.seo_title && !frontmatter.seoTitle) frontmatter.seoTitle = frontmatter.seo_title;
  if (frontmatter.seo_title && !frontmatter.meta_title) frontmatter.meta_title = frontmatter.seo_title;
  if (frontmatter.meta_title && !frontmatter.metaTitle) frontmatter.metaTitle = frontmatter.meta_title;
  if (frontmatter.meta_description && !frontmatter.metaDescription) frontmatter.metaDescription = frontmatter.meta_description;
  if (frontmatter.open_graph_title && !frontmatter.openGraphTitle) frontmatter.openGraphTitle = frontmatter.open_graph_title;
  if (frontmatter.open_graph_description && !frontmatter.openGraphDescription) frontmatter.openGraphDescription = frontmatter.open_graph_description;
  if (frontmatter.featured_image_filename && !frontmatter.featuredImageFilename) frontmatter.featuredImageFilename = frontmatter.featured_image_filename;
  if (frontmatter.featured_image_alt && !frontmatter.featuredImageAlt) frontmatter.featuredImageAlt = frontmatter.featured_image_alt;

  return { frontmatter, content };
}

export function extractFaqs(content: string): Array<{ question: string; answer: string }> {
  if (!content) return [];
  const faqMatch = content.match(/## Frequently asked questions\s*\n([\s\S]*?)(?=\n## |\n---|\n### Sources|\n<!--|$)/i);
  if (!faqMatch) return [];

  const section = faqMatch[1].trim();
  const items: Array<{ question: string; answer: string }> = [];
  const regex = /###\s+([^\n]+)\n([\s\S]*?)(?=\n###|\s*$)/g;
  let match;
  while ((match = regex.exec(section)) !== null) {
    items.push({
      question: match[1].trim(),
      answer: match[2].trim(),
    });
  }
  return items;
}

export function extractHeadings(content: string): Array<{ level: number; text: string; id: string }> {
  if (!content) return [];
  const headings: Array<{ level: number; text: string; id: string }> = [];
  const usedIds = new Set<string>();

  const lines = content.split('\n');
  for (const line of lines) {
    const headingMatch = matchHeading(line);
    if (headingMatch && headingMatch.level >= 2 && headingMatch.level <= 3) {
      let id = slugifyHeading(headingMatch.text);
      if (!id) id = `section-${headings.length + 1}`;
      if (usedIds.has(id)) {
        id = `${id}-${headings.length + 1}`;
      }
      usedIds.add(id);
      headings.push({ level: headingMatch.level, text: headingMatch.text, id });
    }
  }
  return headings;
}

export function parseInlineMarkdown(text: string): string {
  if (!text) return '';

  const inlineCodes: string[] = [];
  const inlineHtmlTags: string[] = [];

  let result = text;

  // 1. Protect inline code spans (`code`)
  result = result.replace(/`([^`\n]+)`/g, (_match, code) => {
    const idx = inlineCodes.length;
    inlineCodes.push(`<code>${escapeHtml(code)}</code>`);
    return `@@INLINE_CODE_${idx}@@`;
  });

  // 2. Protect existing inline HTML tags (<a>, <em>, <strong>, etc.) so attributes are untouched
  result = result.replace(/<\/?[a-zA-Z][^>\n]*>/g, (tag) => {
    const idx = inlineHtmlTags.length;
    inlineHtmlTags.push(tag);
    return `@@INLINE_TAG_${idx}@@`;
  });

  // 3. Markdown images: ![alt](url)
  result = result.replace(/!\[([^\]]*)\]\(([^)\s]+(?:\s+"[^"]*")?)\)/g, (_match, alt, rawTarget) => {
    const cleanUrl = rawTarget.replace(/\s+"[^"]*"$/, '').trim();
    if (!isSafeUrl(cleanUrl)) return escapeHtml(alt);
    return `<img src="${escapeHtml(cleanUrl)}" alt="${escapeHtml(alt)}" class="rounded-3xl border border-slate-200 my-8 w-full object-cover max-h-[500px] shadow-sm" loading="lazy" />`;
  });

  // 4. Markdown links: [text](url)
  result = result.replace(/\[([^\]]+)\]\(([^)\s]+(?:\s+"[^"]*")?)\)/g, (_match, label, rawTarget) => {
    const cleanUrl = rawTarget.replace(/\s+"[^"]*"$/, '').trim();
    if (!isSafeUrl(cleanUrl)) return label;
    const isExternal = /^https?:\/\//i.test(cleanUrl);
    const extraAttrs = isExternal ? ' target="_blank" rel="noopener noreferrer"' : '';
    return `<a href="${escapeHtml(cleanUrl)}"${extraAttrs}>${label}</a>`;
  });

  // 5. Bold + italic: ***text*** or ___text___
  result = result.replace(/\*\*\*([^*\n]+)\*\*\*/g, '<strong><em>$1</em></strong>');
  result = result.replace(/(^|[\s(>])___([^_\n]+)___(?=[\s.,;:!?<)]|$)/g, '$1<strong><em>$2</em></strong>');

  // 6. Bold: **text** or __text__
  result = result.replace(/\*\*([^*\n]+)\*\*/g, '<strong>$1</strong>');
  result = result.replace(/(^|[\s(>])__([^_\n]+)__(?=[\s.,;:!?<)]|$)/g, '$1<strong>$2</strong>');

  // 7. Italic: *text* or word-boundary _text_
  result = result.replace(
    /(^|[\s(>])\*([^\s*](?:[^*\n]*?[^\s*])?)\*(?=[\s.,;:!?<)]|$)/g,
    '$1<em>$2</em>'
  );
  result = result.replace(
    /(^|[\s(>])_([^\s_](?:[^_\n]*?[^\s_])?)_(?=[\s.,;:!?<)]|$)/g,
    '$1<em>$2</em>'
  );

  // 8. Strikethrough: ~~text~~
  result = result.replace(/~~([^~\n]+)~~/g, '<del>$1</del>');

  // 9. Restore protected inline HTML tags and inline code spans
  result = result.replace(/@@INLINE_TAG_(\d+)@@/g, (_m, idx) => inlineHtmlTags[Number(idx)] ?? '');
  result = result.replace(/@@INLINE_CODE_(\d+)@@/g, (_m, idx) => inlineCodes[Number(idx)] ?? '');

  return result;
}

interface ParsedListItem {
  content: string;
  children: ParsedListBlock[];
}

interface ParsedListBlock {
  type: 'ul' | 'ol';
  indent: number;
  start?: number;
  items: ParsedListItem[];
}

const UL_REGEX = /^(\s*)(?:[-*+]\s+|-(?=[A-Za-z]))(.*)$/;
const OL_REGEX = /^(\s*)(\d+)[.)](?:\s+|(?=[A-Za-z]))(.*)$/;
const HEADING_REGEX = /^\s*(#{2,6}(?!#)\s*(.+?)|#\s+(.+?)|#(?![#\s]|[0-9]+\b)(.+?))\s*#*\s*$/;
const BLOCKQUOTE_REGEX = /^\s*>\s?(.*)$/;
const HR_REGEX = /^\s*(?:-\s*){3,}$|^\s*(?:\*\s*){3,}$|^\s*(?:_\s*){3,}$/;
const BLOCK_HTML_START_REGEX =
  /^\s*<\/?(?:p|div|h[1-6]|ul|ol|li|blockquote|pre|table|thead|tbody|tfoot|tr|th|td|hr|section|article|header|footer|aside|figure|figcaption|iframe|script|style|img|details|summary)\b/i;

function matchHeading(line: string): { level: number; text: string } | null {
  const m = HEADING_REGEX.exec(line);
  if (!m) return null;
  const trimmed = line.trim();
  const hashes = trimmed.match(/^(#{1,6})/);
  const level = hashes ? hashes[1].length : 1;
  const text = (m[2] ?? m[3] ?? m[4] ?? '').replace(/\s+#+$/, '').trim();
  if (!text) return null;
  return { level, text };
}

function matchListMarker(line: string): { type: 'ul' | 'ol'; indent: number; content: string; start?: number } | null {
  const ul = UL_REGEX.exec(line);
  if (ul) {
    return { type: 'ul', indent: ul[1].length, content: ul[2] };
  }
  const ol = OL_REGEX.exec(line);
  if (ol) {
    return {
      type: 'ol',
      indent: ol[1].length,
      start: Number(ol[2]),
      content: ol[3],
    };
  }
  return null;
}

function renderListBlock(block: ParsedListBlock): string {
  const startAttr = block.type === 'ol' && block.start && block.start !== 1 ? ` start="${block.start}"` : '';
  const itemsHtml = block.items
    .map((item) => {
      const renderedText = parseInlineMarkdown(item.content.trim());
      const nestedHtml = item.children.map(renderListBlock).join('');
      return `<li>${renderedText}${nestedHtml}</li>`;
    })
    .join('\n');
  return `<${block.type}${startAttr}>\n${itemsHtml}\n</${block.type}>`;
}

function parseListSequence(
  lines: string[],
  startIdx: number,
  baseIndent: number,
  expectedType: 'ul' | 'ol'
): { block: ParsedListBlock; nextIdx: number } {
  const firstMarker = matchListMarker(lines[startIdx]);
  const block: ParsedListBlock = {
    type: expectedType,
    indent: baseIndent,
    start: expectedType === 'ol' ? firstMarker?.start : undefined,
    items: [],
  };

  let idx = startIdx;
  while (idx < lines.length) {
    const line = lines[idx];
    if (!line.trim()) {
      const next = lines[idx + 1];
      const nextMarker = next ? matchListMarker(next) : null;
      if (nextMarker && nextMarker.indent >= baseIndent && (nextMarker.indent > baseIndent || nextMarker.type === expectedType)) {
        idx++;
        continue;
      }
      break;
    }

    const marker = matchListMarker(line);
    if (!marker) {
      if (block.items.length > 0 && /^\s{2,}\S/.test(line)) {
        block.items[block.items.length - 1].content += ' ' + line.trim();
        idx++;
        continue;
      }
      break;
    }

    if (marker.indent < baseIndent) {
      break;
    }

    if (marker.indent > baseIndent && block.items.length > 0) {
      const nested = parseListSequence(lines, idx, marker.indent, marker.type);
      block.items[block.items.length - 1].children.push(nested.block);
      idx = nested.nextIdx;
      continue;
    }

    if (marker.indent === baseIndent && marker.type !== expectedType) {
      break;
    }

    block.items.push({ content: marker.content, children: [] });
    idx++;
  }

  return { block, nextIdx: idx };
}

function isTableRow(line: string): boolean {
  const trimmed = line.trim();
  return trimmed.startsWith('|') && trimmed.endsWith('|') && trimmed.includes('|');
}

function isTableSeparator(line: string): boolean {
  const trimmed = line.trim();
  if (!isTableRow(trimmed)) return false;
  const inner = trimmed.slice(1, -1).trim();
  const cells = inner.split('|').map((c) => c.trim());
  return cells.length > 0 && cells.every((c) => /^:?-+:?$/.test(c));
}

function parseTableBlock(
  lines: string[],
  startIdx: number
): { html: string; nextIdx: number } | null {
  const headerLine = lines[startIdx].trim();
  if (startIdx + 1 >= lines.length) return null;
  const separatorLine = lines[startIdx + 1].trim();
  if (!isTableSeparator(separatorLine)) return null;

  const headerCells = headerLine
    .slice(1, -1)
    .split('|')
    .map((c) => c.trim());
  const alignments = separatorLine
    .slice(1, -1)
    .split('|')
    .map((c) => {
      const t = c.trim();
      if (t.startsWith(':') && t.endsWith(':')) return 'center';
      if (t.endsWith(':')) return 'right';
      return 'left';
    });

  const theadHtml = headerCells
    .map((cell, i) => {
      const align = alignments[i] || 'left';
      return `<th class="py-3 px-4 font-bold text-slate-900 text-sm border-b border-slate-200 text-${align}">${parseInlineMarkdown(cell)}</th>`;
    })
    .join('');

  const rowsHtml: string[] = [];
  let idx = startIdx + 2;
  while (idx < lines.length) {
    const line = lines[idx].trim();
    if (!line || !isTableRow(line)) break;
    const cells = line
      .slice(1, -1)
      .split('|')
      .map((c) => c.trim());
    const rowTds = cells
      .map((cell, i) => {
        const align = alignments[i] || 'left';
        return `<td class="py-3 px-4 text-slate-700 text-sm border-b border-slate-100 text-${align}">${parseInlineMarkdown(cell)}</td>`;
      })
      .join('');
    rowsHtml.push(`<tr class="hover:bg-slate-50/60 transition-colors">${rowTds}</tr>`);
    idx++;
  }

  const tableHtml = `
<div class="overflow-x-auto my-8 rounded-2xl border border-slate-200 shadow-sm bg-white not-prose">
  <table class="w-full text-left border-collapse">
    <thead>
      <tr class="bg-slate-50">${theadHtml}</tr>
    </thead>
    <tbody>
      ${rowsHtml.join('\n')}
    </tbody>
  </table>
</div>`.trim();

  return { html: tableHtml, nextIdx: idx };
}

function extractHtmlBlock(lines: string[], startIdx: number): { html: string; nextIdx: number } {
  const firstLine = lines[startIdx];
  const openTagMatch = firstLine.match(/^\s*<([a-zA-Z][a-zA-Z0-9-]*)\b([^>]*)>/);
  if (!openTagMatch) {
    return { html: firstLine, nextIdx: startIdx + 1 };
  }

  const tagName = openTagMatch[1].toLowerCase();
  const isSelfClosing =
    tagName === 'hr' ||
    tagName === 'img' ||
    tagName === 'br' ||
    /\/>\s*$/.test(firstLine);

  const openRe = new RegExp(`<${tagName}\\b[^>]*>`, 'gi');
  const closeRe = new RegExp(`</${tagName}\\s*>`, 'gi');

  const countBalance = (chunk: string) => {
    const opens = (chunk.match(openRe) || []).length;
    const closes = (chunk.match(closeRe) || []).length;
    return opens - closes;
  };

  if (isSelfClosing || countBalance(firstLine) <= 0) {
    return { html: firstLine, nextIdx: startIdx + 1 };
  }

  const collected = [firstLine];
  let balance = countBalance(firstLine);
  let idx = startIdx + 1;

  while (idx < lines.length && balance > 0) {
    const current = lines[idx];
    if ((tagName === 'p' || /^h[1-6]$/.test(tagName)) && !current.trim()) {
      break;
    }
    collected.push(current);
    balance += countBalance(current);
    idx++;
  }

  return { html: collected.join('\n'), nextIdx: idx };
}

export function renderMarkdownToHtml(rawContent: string): string {
  if (!rawContent) return '';

  // 0. Automatically extract and strip YAML frontmatter if present
  let contentToProcess = rawContent;
  if (rawContent.trimStart().startsWith('---')) {
    const extracted = extractFrontmatter(rawContent);
    contentToProcess = extracted.content;
  }

  const blockPlaceholders: string[] = [];
  const stashBlock = (html: string) => {
    const id = blockPlaceholders.length;
    blockPlaceholders.push(html);
    return `\n@@MD_BLOCK_${id}@@\n`;
  };

  let normalized = contentToProcess.replace(/\r\n/g, '\n');

  // 1. Protect fenced code blocks (```lang ... ```)
  normalized = normalized.replace(/^```([^\n]*)\n([\s\S]*?)^```[ \t]*(?=\n|$)/gm, (_m, langRaw, codeBody) => {
    const lang = String(langRaw || '').trim().replace(/[^a-zA-Z0-9_-]/g, '');
    const classAttr = lang ? ` class="language-${lang}"` : '';
    return stashBlock(`<pre><code${classAttr}>${escapeHtml(codeBody.replace(/\n$/, ''))}</code></pre>`);
  });

  // 2. Protect existing <pre>, <table>, <script>, <style>, <iframe> blocks verbatim
  normalized = normalized.replace(/<(pre|table|script|style|iframe)\b[^>]*>[\s\S]*?<\/\1>/gi, (match) =>
    stashBlock(match)
  );

  // 3. Protect standalone HTML comments
  normalized = normalized.replace(/<!--[\s\S]*?-->/g, (match) => stashBlock(match));

  const lines = normalized.split('\n');
  const output: string[] = [];
  const usedHeadingIds = new Set<string>();
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      i++;
      continue;
    }

    // Stashed block placeholder line
    if (/^@@MD_BLOCK_\d+@@$/.test(trimmed)) {
      output.push(trimmed);
      i++;
      continue;
    }

    // Check for GFM Markdown Table
    if (isTableRow(line) && i + 1 < lines.length && isTableSeparator(lines[i + 1])) {
      const parsedTable = parseTableBlock(lines, i);
      if (parsedTable) {
        output.push(stashBlock(parsedTable.html));
        i = parsedTable.nextIdx;
        continue;
      }
    }

    // Headings (#Test, ##Test, # .. ######)
    const headingMatch = matchHeading(line);
    if (headingMatch) {
      let slugId = slugifyHeading(headingMatch.text);
      if (!slugId) slugId = `section-${usedHeadingIds.size + 1}`;
      if (usedHeadingIds.has(slugId)) {
        slugId = `${slugId}-${usedHeadingIds.size + 1}`;
      }
      usedHeadingIds.add(slugId);

      const idAttr = ` id="${slugId}"`;
      const classAttr = headingMatch.level >= 2 ? ' class="scroll-mt-28"' : '';
      output.push(`<h${headingMatch.level}${idAttr}${classAttr}>${parseInlineMarkdown(headingMatch.text)}</h${headingMatch.level}>`);
      i++;
      continue;
    }

    // Horizontal rule (---, ***, ___)
    if (HR_REGEX.test(line)) {
      output.push('<hr />');
      i++;
      continue;
    }

    // Blockquote (> ...)
    if (BLOCKQUOTE_REGEX.test(line)) {
      const quoteLines: string[] = [];
      while (i < lines.length && BLOCKQUOTE_REGEX.test(lines[i])) {
        const qm = BLOCKQUOTE_REGEX.exec(lines[i]);
        quoteLines.push(qm ? qm[1] : '');
        i++;
      }
      const innerHtml = renderMarkdownToHtml(quoteLines.join('\n'));
      output.push(`<blockquote>\n${innerHtml}\n</blockquote>`);
      continue;
    }

    // Ordered or Unordered Lists (-, *, +, 1.)
    const listMarker = matchListMarker(line);
    if (listMarker) {
      const { block, nextIdx } = parseListSequence(lines, i, listMarker.indent, listMarker.type);
      output.push(renderListBlock(block));
      i = nextIdx;
      continue;
    }

    // Existing block-level HTML tag
    if (BLOCK_HTML_START_REGEX.test(line)) {
      const { html, nextIdx } = extractHtmlBlock(lines, i);
      output.push(html);
      i = nextIdx;
      continue;
    }

    // Standard paragraph (collect contiguous plain lines until next block boundary)
    const paraLines: string[] = [];
    while (i < lines.length) {
      const curr = lines[i];
      const currTrim = curr.trim();
      if (
        !currTrim ||
        /^@@MD_BLOCK_\d+@@$/.test(currTrim) ||
        Boolean(matchHeading(curr)) ||
        HR_REGEX.test(curr) ||
        BLOCKQUOTE_REGEX.test(curr) ||
        matchListMarker(curr) ||
        BLOCK_HTML_START_REGEX.test(curr) ||
        (isTableRow(curr) && i + 1 < lines.length && isTableSeparator(lines[i + 1]))
      ) {
        break;
      }
      paraLines.push(parseInlineMarkdown(currTrim));
      i++;
    }

    if (paraLines.length > 0) {
      output.push(`<p>${paraLines.join('<br />')}</p>`);
    }
  }

  let html = output.join('\n');
  html = html.replace(/@@MD_BLOCK_(\d+)@@/g, (_m, idx) => blockPlaceholders[Number(idx)] ?? '');

  return html;
}
