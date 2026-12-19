import { useEffect, useRef, useState } from 'react';

const canAnimate = () =>
  typeof IntersectionObserver !== 'undefined' &&
  !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Returns [ref, seen]. `seen` turns true the first time the element is on screen. */
export function useSeen() {
  const ref = useRef(null);
  const [seen, setSeen] = useState(() => !canAnimate());

  useEffect(() => {
    if (seen || !ref.current) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          observer.disconnect();
        }
      },
      { rootMargin: '0px 0px -8% 0px' },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [seen]);

  return [ref, seen];
}

/** Fades content in when it scrolls into view. */
export default function Reveal({ as: Tag = 'div', className = '', children, ...rest }) {
  const [ref, seen] = useSeen();
  return (
    <Tag ref={ref} className={`reveal ${seen ? 'in' : ''} ${className}`} {...rest}>
      {children}
    </Tag>
  );
}
