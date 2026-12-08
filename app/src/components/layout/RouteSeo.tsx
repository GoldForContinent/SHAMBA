import { useEffect } from 'react';
import { useLocation } from 'react-router';
import { getProductBySlug } from '@/data/products';

const SITE_URL = 'https://dijonprimeagrolimited.co.ke';
const BRAND = 'Dijon Prime Agro Limited';

interface PageMeta {
  title: string;
  description: string;
}

const pageMeta: Record<string, PageMeta> = {
  '/': {
    title: `${BRAND} | Premium Agricultural Trading & Sourcing`,
    description:
      'Dijon Prime Agro Limited supplies premium agricultural products from East Africa to international buyers — ethical sourcing, export documentation and quality assurance.',
  },
  '/assortment': {
    title: `Our Assortment | ${BRAND}`,
    description:
      'Explore our full range of agricultural products: hides & skins, sisal fiber, coffee, spices, cereals, nuts, oils and fresh produce sourced across East Africa.',
  },
  '/assortment/food-ingredients': {
    title: `Food Ingredients | ${BRAND}`,
    description:
      'Bulk food ingredients sourced and quality-checked for food manufacturers, distributors and private label brands — spices, flours, oils, honey and more.',
  },
  '/assortment/private-label': {
    title: `Private Label Solutions | ${BRAND}`,
    description:
      'Launch your own agricultural product line with our private label services: sourcing, packaging, labelling and export-ready supply chain support.',
  },
  '/shop': {
    title: `Shop Agricultural Products | ${BRAND}`,
    description:
      'Browse and enquire about our export-grade agricultural products, including macadamia, coffee, spices, oils, cereals and dried fruit.',
  },
  '/what-we-do': {
    title: `What We Do | ${BRAND}`,
    description:
      'From farm-level sourcing to export logistics, we connect East African producers with international buyers through a transparent, ethical supply chain.',
  },
  '/quality': {
    title: `Quality Assurance | ${BRAND}`,
    description:
      'Our quality assurance process covers grading, testing, traceability and compliance so every shipment meets international buyer standards.',
  },
  '/quality/services': {
    title: `Sourcing & Export Services | ${BRAND}`,
    description:
      'End-to-end agricultural sourcing, consolidation, quality inspection and export documentation services for international buyers.',
  },
  '/contact': {
    title: `Contact Us | ${BRAND}`,
    description:
      'Get in touch with Dijon Prime Agro Limited — Ngong Road, Nairobi, Kenya. Call +254 752 448 343 or email dijonprimeagrolimited@gmail.com.',
  },
  '/privacy-policy': {
    title: `Privacy Policy | ${BRAND}`,
    description: 'How Dijon Prime Agro Limited collects, uses and protects your personal information.',
  },
  '/terms-of-service': {
    title: `Terms of Service | ${BRAND}`,
    description: 'The terms and conditions that govern the use of the Dijon Prime Agro Limited website and services.',
  },
};

function setMeta(selector: string, attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setCanonical(href: string) {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

/**
 * Keeps the document title, description and canonical URL in sync with the
 * current client-side route. Google renders JavaScript, so this is what makes
 * each route report its own canonical instead of inheriting the home page's.
 */
export default function RouteSeo() {
  const { pathname } = useLocation();

  useEffect(() => {
    const normalised = pathname !== '/' && pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
    let meta = pageMeta[normalised];

    if (!meta && normalised.startsWith('/shop/')) {
      const product = getProductBySlug(normalised.slice('/shop/'.length));
      if (product) {
        meta = {
          title: `${product.productName} | ${BRAND}`,
          description: product.description,
        };
      }
    }

    if (!meta) {
      meta = {
        title: `Page Not Found | ${BRAND}`,
        description: 'The page you are looking for could not be found.',
      };
    }

    const canonical = `${SITE_URL}${normalised === '/' ? '/' : normalised}`;

    document.title = meta.title;
    setCanonical(canonical);
    setMeta('meta[name="description"]', 'name', 'description', meta.description);
    setMeta('meta[property="og:url"]', 'property', 'og:url', canonical);
    setMeta('meta[property="og:title"]', 'property', 'og:title', meta.title);
    setMeta('meta[property="og:description"]', 'property', 'og:description', meta.description);
    setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', meta.title);
    setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', meta.description);

    setMeta(
      'meta[name="robots"]',
      'name',
      'robots',
      'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1',
    );
  }, [pathname]);

  return null;
}
