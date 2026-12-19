import { useLayoutEffect, useRef } from 'react';

/**
 * Scales one line of text so it fills the width of its box (up to `max` px).
 * Used for the giant page titles.
 */
export default function FitText({ children, fitKey = children, max = 304, className = '' }) {
  const box = useRef(null);
  const text = useRef(null);

  useLayoutEffect(() => {
    const fit = () => {
      if (!box.current || !text.current) return;
      text.current.style.fontSize = '100px';
      const natural = text.current.getBoundingClientRect().width;
      if (!natural) return;
      const size = Math.min(max, (box.current.clientWidth / natural) * 100 * 0.995);
      text.current.style.fontSize = `${size}px`;
    };
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(box.current);
    document.fonts?.ready.then(fit); // fit again when the title font has loaded
    return () => observer.disconnect();
  }, [fitKey, max]);

  return (
    <span ref={box} className="fit">
      <span ref={text} className={`fit-text ${className}`}>
        {children}
      </span>
    </span>
  );
}
