import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { NAVIGATION_ITEMS } from '../data/navigationData';

interface PageSEOProps {
  title?: string;
  description?: string;
}

export const PageSEO: React.FC<PageSEOProps> = ({ title, description }) => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });

    const navItem = NAVIGATION_ITEMS.find((item) => item.path === pathname);
    const resolvedTitle =
      title ||
      navItem?.seoTitle ||
      'ISKCON Ghaziabad – Sri Sri Radha Madan Mohan Mandir Heritage Archive';
    const resolvedDescription =
      description ||
      navItem?.seoDescription ||
      'Explore the history, devotion, architecture, presiding deities, and spiritual traditions of ISKCON Sri Sri Radha Madan Mohan Mandir, Raj Nagar, Ghaziabad.';

    document.title = resolvedTitle;

    const setMeta = (selector: string, content: string) => {
      const el = document.querySelector(selector);
      if (el) {
        el.setAttribute('content', content);
      }
    };

    setMeta('meta[name="description"]', resolvedDescription);
    setMeta('meta[property="og:title"]', resolvedTitle);
    setMeta('meta[property="og:description"]', resolvedDescription);
    setMeta('meta[name="twitter:title"]', resolvedTitle);
    setMeta('meta[name="twitter:description"]', resolvedDescription);

    const basePath = (import.meta.env.BASE_URL || '/').replace(/\/$/, '');
    const normalizedPath = pathname === '/' ? '/' : pathname;
    const canonicalEl = document.querySelector('link[rel="canonical"]');
    const canonicalUrl = `${window.location.origin}${basePath}${normalizedPath}`;
    if (canonicalEl) {
      canonicalEl.setAttribute('href', canonicalUrl);
    }

    // Dynamic BreadcrumbList JSON-LD
    const breadcrumbScriptId = 'dynamic-breadcrumb-jsonld';
    let scriptEl = document.getElementById(breadcrumbScriptId) as HTMLScriptElement | null;
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = breadcrumbScriptId;
      scriptEl.type = 'application/ld+json';
      document.head.appendChild(scriptEl);
    }

    const breadcrumbItems = [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: `${window.location.origin}${basePath}/`,
      },
    ];

    if (pathname !== '/' && navItem) {
      breadcrumbItems.push({
        '@type': 'ListItem',
        position: 2,
        name: navItem.label,
        item: canonicalUrl,
      });
    }

    scriptEl.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbItems,
    });
  }, [pathname, title, description]);

  return null;
};
