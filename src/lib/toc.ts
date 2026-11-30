/**
 * Give every <h2> in article HTML a stable id and return a table of contents.
 * Runs at render time, so stored content stays untouched (and sanitised).
 */
export interface TocItem {
    id: string;
    text: string;
}

const decode = (s: string) =>
    s
        .replace(/<[^>]+>/g, '')
        .replace(/&amp;/g, '&')
        .replace(/&rsquo;|&#39;|&apos;/g, "'")
        .replace(/&ldquo;|&rdquo;|&quot;/g, '"')
        .replace(/&mdash;|&ndash;/g, '-')
        .replace(/&nbsp;/g, ' ')
        .replace(/&[a-z#0-9]+;/gi, '')
        .trim();

export function withHeadingIds(html: string): { html: string; toc: TocItem[] } {
    const toc: TocItem[] = [];
    const used = new Set<string>();
    const out = html.replace(/<h2(\s[^>]*)?>([\s\S]*?)<\/h2>/g, (match, attrs: string | undefined, inner: string) => {
        if (attrs && /\sid=/.test(attrs)) return match;
        const text = decode(inner);
        let id = text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60) || 'section';
        let n = 2;
        while (used.has(id)) id = `${id}-${n++}`;
        used.add(id);
        toc.push({ id, text });
        return `<h2 id="${id}"${attrs ?? ''}>${inner}</h2>`;
    });
    // Wide code blocks scroll horizontally; tabindex lets keyboard users scroll them.
    const withFocusablePre = out
        .replace(/<pre(?![^>]*tabindex)/g, '<pre tabindex="0"')
        // Tables scroll sideways on phones; keyboard users need to reach them too.
        .replace(/<table(?![^>]*tabindex)/g, '<table tabindex="0"');
    // Article figures sit below the fold: load them lazily without blocking paint.
    const withLazyImages = withFocusablePre.replace(/<img(?![^>]*\sloading=)/g, '<img loading="lazy" decoding="async"');
    // Charts open full size in a new tab so phone readers can zoom into the labels.
    const withChartLinks = withLazyImages.replace(
        /(<a\b[^>]*>\s*)?(<img\b[^>]*\ssrc="(\/blog-assets\/[^"]+\.svg)"[^>]*>)/g,
        (match, openA, img, src) => (openA ? match : `<a href="${src}" target="_blank" rel="noopener">${img}</a>`),
    );
    return { html: withChartLinks, toc };
}
