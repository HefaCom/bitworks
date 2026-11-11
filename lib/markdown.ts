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
      // Allow a single blank line only if the very next non-empty line continues at same indent & list type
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
      // Continuation indented line belonging to previous item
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
    // Prevent an unclosed <p> or <h1-6> from swallowing subsequent Markdown blocks across blank lines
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

  const blockPlaceholders: string[] = [];
  const stashBlock = (html: string) => {
    const id = blockPlaceholders.length;
    blockPlaceholders.push(html);
    return `\n@@MD_BLOCK_${id}@@\n`;
  };

  let normalized = rawContent.replace(/\r\n/g, '\n');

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

    // Headings (#Test, ##Test, # .. ######)
    const headingMatch = matchHeading(line);
    if (headingMatch) {
      output.push(`<h${headingMatch.level}>${parseInlineMarkdown(headingMatch.text)}</h${headingMatch.level}>`);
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
        BLOCK_HTML_START_REGEX.test(curr)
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
