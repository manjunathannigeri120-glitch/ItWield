import { useEffect } from 'react';
import { trackPageView } from '@/lib/analytics';

export const SITE_URL = 'https://www.itwield.com';

function setTag(selector: string, attrs: Record<string, string>) {
  let el = document.head.querySelector(selector) as HTMLMetaElement | HTMLLinkElement | null;
  if (!el) {
    el = document.createElement(selector.startsWith('link') ? 'link' : 'meta');
    document.head.appendChild(el);
  }
  Object.entries(attrs).forEach(([k, v]) => el!.setAttribute(k, v));
}

/**
 * Sets the per-route title, description, social tags and canonical URL.
 * The SPA ships one index.html, so without this every route shared the same
 * title and the same canonical.
 */
export function usePageMeta({ title, description, path }: { title: string; description: string; path?: string }) {
  useEffect(() => {
    const canonical = `${SITE_URL}${path || window.location.pathname}`;
    document.title = title;
    setTag('meta[name="description"]', { name: 'description', content: description });
    setTag('meta[property="og:title"]', { property: 'og:title', content: title });
    setTag('meta[property="og:description"]', { property: 'og:description', content: description });
    setTag('meta[property="og:url"]', { property: 'og:url', content: canonical });
    setTag('meta[name="twitter:title"]', { name: 'twitter:title', content: title });
    setTag('meta[name="twitter:description"]', { name: 'twitter:description', content: description });
    setTag('link[rel="canonical"]', { rel: 'canonical', href: canonical });
    // Client-side route changes would otherwise never reach analytics.
    trackPageView(canonical);
  }, [title, description, path]);
}
