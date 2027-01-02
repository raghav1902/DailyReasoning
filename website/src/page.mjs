// The bones shared by every smaller page: where you are, a heading, one or two sentences, the content, and a last call that fits the page.
import { esc, absUrl, trackSitemap, layout, renderBreadcrumbs, breadcrumbSchema, ORG, AUTHOR } from './templates.mjs';
import { SITE } from './site-config.mjs';
import { lastCall } from './last-call.mjs';

export const PRINT = '<button type="button" class="btn btn-secondary btn-sm" data-print-page>Print or save as PDF</button>';
export function page(rel, { crumbs, nav = '', title, description, h1, lead, under = '', body, schemas = [], ogType = 'website', wide = false }) {
  const depth = rel.split('/').length - 1, prefix = '../'.repeat(depth) || './', trail = [['Home', 'index.html'], ...crumbs];
  trackSitemap(rel);
  return [rel, layout({
    relPath: rel, depth, activeNav: nav, title, description, ogType,
    schemas: [breadcrumbSchema(trail.map(([name, url], i) => ({ name, url: i === trail.length - 1 ? rel : url }))), ...schemas],
    bodyHtml: `<section class="page-hero"><div class="container${wide ? '' : ' narrow'}">${renderBreadcrumbs(trail.map(([name, href]) => ({ name, href })), prefix)}<h1>${h1}</h1>${lead ? `<p class="lead">${lead}</p>` : ''}${under}</div></section>
<section class="section-tight"><div class="container${wide ? '' : ' narrow'}">${body}</div></section>${lastCall(rel)}`
  })];
}
export const links = (list) => `<ul class="next-links">${list.map(([name, href]) => `<li><a class="more" href="${href}">${esc(name)}</a></li>`).join('')}</ul>`;
export const rows = (list) => `<ul class="rows two">${list.map(([href, name, text, meta]) => `<li><a class="row-post" href="${href}"><h2>${name}</h2><p>${text}</p>${meta ? `<span class="meta">${meta}</span>` : ''}</a></li>`).join('')}</ul>`;
export const table = (head, body) => `<div class="table-wrap"><table><thead><tr>${head.map((h) => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${body.map((r) => `<tr>${r.map((c, i) => (i ? `<td>${c}</td>` : `<th scope="row">${c}</th>`)).join('')}</tr>`).join('')}</tbody></table></div>`;
export const article = (headline, description) => ({ '@context': 'https://schema.org', '@type': 'Article', headline, description, inLanguage: 'en-IN', dateModified: SITE.updatedDate, author: AUTHOR, publisher: ORG });
export const inShort = (html) => `<div class="quick-answer"><span class="quick-answer-label">In short</span><p>${html}</p></div>`;
