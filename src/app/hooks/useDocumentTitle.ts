import { useEffect } from 'react';

/**
 * Sets document.title for the current page. Every title includes the studio
 * name so search results and browser tabs stay consistently on-brand.
 */
export function useDocumentTitle(pageTitle: string) {
  useEffect(() => {
    const previous = document.title;
    document.title = pageTitle ? `${pageTitle} · Studio Tom Arbeli` : 'Studio Tom Arbeli · Designing Gut Feelings';
    return () => {
      document.title = previous;
    };
  }, [pageTitle]);
}
