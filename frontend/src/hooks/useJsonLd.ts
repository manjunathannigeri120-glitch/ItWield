import { useEffect } from 'react';

const SCRIPT_ATTR = 'data-itwield-jsonld';

/**
 * Injects schema.org JSON-LD for the current route and removes it on unmount.
 * Written as `<script type="application/ld+json">` tags, one per schema.
 */
export function useJsonLd(schemas: object[]) {
  useEffect(() => {
    schemas.forEach((schema, index) => {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute(SCRIPT_ATTR, String(index));
      script.textContent = JSON.stringify(schema);
      document.head.appendChild(script);
    });

    return () => {
      document.head.querySelectorAll(`script[${SCRIPT_ATTR}]`).forEach((node) => node.remove());
    };
    // The schemas are module-level constants per page; stringify to compare content.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [JSON.stringify(schemas)]);
}
