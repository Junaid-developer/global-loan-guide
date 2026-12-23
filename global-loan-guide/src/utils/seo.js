/**
 * Lightweight client-side SEO metadata manager.
 * Updates document title, meta description, OpenGraph, Twitter tags, and canonical URL per route.
 */
function upsertMeta(selector, attributes) {
  let tag = document.head.querySelector(selector);
  if (!tag) {
    tag = document.createElement('meta');
    document.head.appendChild(tag);
  }
  Object.entries(attributes).forEach(([key, value]) => {
    tag.setAttribute(key, value);
  });
}

function upsertLink(rel, href) {
  let link = document.head.querySelector(`link[rel="${rel}"]`);
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', rel);
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

export function applyRouteSeo({ title, description, path }) {
  const fullTitle = title.includes('Global Loan Guide') ? title : `${title} | Global Loan Guide`;
  document.title = fullTitle;

  upsertMeta('meta[name="description"]', { name: 'description', content: description });
  upsertMeta('meta[property="og:title"]', { property: 'og:title', content: fullTitle });
  upsertMeta('meta[property="og:description"]', { property: 'og:description', content: description });
  upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title', content: fullTitle });
  upsertMeta('meta[name="twitter:description"]', { name: 'twitter:description', content: description });

  if (typeof window !== 'undefined') {
    const canonical = `${window.location.origin}${path || window.location.pathname}`;
    upsertMeta('meta[property="og:url"]', { property: 'og:url', content: canonical });
    upsertLink('canonical', canonical);
  }
}
