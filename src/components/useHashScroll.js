import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/** Makes links such as /program#impact jump to that part of the page. */
export function useHashScroll() {
  const { hash } = useLocation();
  useEffect(() => {
    if (!hash) return;
    const target = document.getElementById(hash.slice(1));
    if (target) requestAnimationFrame(() => target.scrollIntoView({ behavior: 'instant' }));
  }, [hash]);
}
