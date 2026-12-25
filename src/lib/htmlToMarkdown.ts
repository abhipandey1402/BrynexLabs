/**
 * Turns article HTML into compact Markdown for llms-full.txt. The input is our
 * own editor's output (headings, paragraphs, lists, tables, links, figures),
 * so a small converter is enough and nothing extra ships to the browser.
 */
const ENTITIES: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', rsquo: '’', lsquo: '‘', ldquo: '“', rdquo: '”', ndash: '–', mdash: '—', hellip: '…', rarr: '→', times: '×' };

const decode = (s: string) =>
    s.replace(/&(#x?[0-9a-f]+|[a-z]+);/gi, (all, e: string) => {
        if (e[0] !== '#') return ENTITIES[e.toLowerCase()] ?? all;
        const code = e[1].toLowerCase() === 'x' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
        return Number.isFinite(code) ? String.fromCodePoint(code) : all;
    });

const strip = (s: string) => s.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();

export function htmlToMarkdown(html: string, siteUrl: string): string {
    const text = html
        .replace(/<!--[\s\S]*?-->/g, '')
        .replace(/<(script|style|svg)[\s\S]*?<\/\1>/gi, '')
        .replace(/<a\b[^>]*?href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/gi, (_, href: string, label: string) =>
            `[${strip(label)}](${href.startsWith('/') ? siteUrl + href : href})`)
        .replace(/<(strong|b)\b[^>]*>([\s\S]*?)<\/\1>/gi, '**$2**')
        .replace(/<tr\b[^>]*>([\s\S]*?)<\/tr>/gi, (_, row: string) => {
            const cells = Array.from(row.matchAll(/<t[hd]\b[^>]*>([\s\S]*?)<\/t[hd]>/gi), (m) => strip(m[1]).replace(/\|/g, '/'));
            const line = `\n| ${cells.join(' | ')} |`;
            return /<th\b/i.test(row) && !/<td\b/i.test(row) ? `${line}\n|${' --- |'.repeat(cells.length)}` : line;
        })
        .replace(/<h([1-6])\b[^>]*>([\s\S]*?)<\/h\1>/gi, (_, level: string, t: string) => `\n\n${'#'.repeat(Math.min(6, Number(level) + 1))} ${strip(t)}\n\n`)
        .replace(/<img\b[^>]*?alt="([^"]+)"[^>]*>/gi, '\n\nFigure: $1\n\n')
        .replace(/<li\b[^>]*>/gi, '\n- ')
        .replace(/<br\s*\/?>/gi, '\n')
        .replace(/<\/(p|ul|ol|table|blockquote|figure|div|pre)>/gi, '\n\n')
        .replace(/<[^>]+>/g, '');
    return decode(text).replace(/[ \t]+/g, ' ').replace(/\n[ \t]+/g, '\n').replace(/- \n+/g, '- ').replace(/\n{3,}/g, '\n\n').replace(/^(\|.*\|)\n{2,}(?=\|)/gm, '$1\n').replace(/^(- .*)\n{2,}(?=- )/gm, '$1\n').trim();
}
