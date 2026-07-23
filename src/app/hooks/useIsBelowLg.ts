import { useEffect, useState } from 'react';

const LG_BREAKPOINT = 1024;

/**
 * Tracks whether the viewport is below the site's `lg` breakpoint (1024px) -
 * the same cutoff used everywhere else for desktop/mobile behavior splits
 * (e.g. `lg:hidden` / `hidden lg:block`). Use this only for JS-driven logic
 * that CSS breakpoints alone can't express (like scroll/opacity math).
 */
export function useIsBelowLg() {
  const [isBelowLg, setIsBelowLg] = useState(false);

  useEffect(() => {
    const mql = window.matchMedia(`(max-width: ${LG_BREAKPOINT - 1}px)`);
    const onChange = () => setIsBelowLg(mql.matches);
    onChange();
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, []);

  return isBelowLg;
}
