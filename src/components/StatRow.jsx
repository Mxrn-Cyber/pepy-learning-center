import { useEffect, useState } from 'react';
import { useSeen } from './Reveal.jsx';
import { useLang } from '../i18n/LangContext.jsx';

function CountUp({ value, decimals = 0, start }) {
  const { n } = useLang();
  const [shown, setShown] = useState(start ? value : 0);

  useEffect(() => {
    if (!start) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setShown(value);
      return undefined;
    }
    let frame;
    const began = performance.now();
    const tick = (now) => {
      const p = Math.min(1, (now - began) / 900);
      setShown(value * (1 - Math.pow(1 - p, 3)));
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [start, value]);

  return <>{n(shown.toFixed(decimals))}</>;
}

/** A row of big numbers with small labels. Each item: { value, decimals?, unit?, label, sub? } */
export default function StatRow({ items }) {
  const { t, n } = useLang();
  const [ref, seen] = useSeen();
  return (
    <dl ref={ref} className="ed-stats" style={{ '--cols': items.length }}>
      {items.map((item, i) => (
        <div key={i} className="ed-stat">
          <dt>{t(item.label)}</dt>
          <dd>
            <span className="ed-display ed-stat-n" aria-label={n(item.value)}>
              <CountUp value={item.value} decimals={item.decimals} start={seen} />
            </span>
            {item.unit && <span className="ed-stat-unit">{t(item.unit)}</span>}
            {item.sub && <span className="ed-stat-sub">{t(item.sub)}</span>}
          </dd>
        </div>
      ))}
    </dl>
  );
}
