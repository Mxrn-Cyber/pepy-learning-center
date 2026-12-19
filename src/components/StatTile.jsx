import { useEffect, useState } from 'react';
import FitText from './FitText.jsx';
import { useLang } from '../i18n/LangContext.jsx';
import { b } from '../i18n/ui.js';

const SLIDE_EVERY_MS = 3000; // time each number stays on screen

/**
 * The green square on the home page. It shows one key number at a time and
 * slides to the next one every 3 seconds. The arrows move by hand.
 * It waits while the mouse is over it or a button in it has focus.
 * `items`: [{ value, label }]
 */
export default function StatTile({ items }) {
  const { t, n } = useLang();
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1); // 1 = next (slides in from the right), -1 = previous
  const [paused, setPaused] = useState(false);
  const item = items[index];

  const go = (step) => {
    setDirection(step);
    setIndex((i) => (i + step + items.length) % items.length);
  };

  // The timer starts again after every change, so a click also gets a full 3 seconds.
  useEffect(() => {
    if (paused || items.length < 2) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const timer = setTimeout(() => go(1), SLIDE_EVERY_MS);
    return () => clearTimeout(timer);
  }, [index, paused, items.length]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div
      className="tile-wrap"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="tile">
        <svg className="tile-brackets" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 7V0h7M93 0h7v7M100 93v7h-7M7 100H0v-7" vectorEffect="non-scaling-stroke" />
        </svg>
        {/* The key makes React draw a new block for each number, which plays the slide. */}
        <p key={index} className={`tile-slide ${direction < 0 ? 'from-left' : ''}`}>
          <span className="tile-number">
            <FitText max={150} fitKey={`${n(item.value)}`}>{n(item.value)}</FitText>
          </span>
          <span className="tile-label">{t(item.label)}</span>
        </p>
      </div>
      <div className="tile-nav">
        <span>
          {t(b('Key numbers:', 'តួលេខសំខាន់ៗ៖'))} {n(index + 1)}/{n(items.length)}
        </span>
        <button type="button" onClick={() => go(-1)} aria-label={t(b('Previous number', 'តួលេខមុន'))}>←</button>
        <button type="button" onClick={() => go(1)} aria-label={t(b('Next number', 'តួលេខបន្ទាប់'))}>→</button>
      </div>
    </div>
  );
}
