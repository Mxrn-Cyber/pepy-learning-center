import { useCallback, useState } from 'react';
import Lightbox from './Lightbox.jsx';
import { useLang } from '../i18n/LangContext.jsx';
import { b } from '../i18n/ui.js';
import { allPhotos, categories, photosOf } from '../data/photos.js';

const FIRST = 9; // photos shown before "Show all"

/**
 * Photo gallery. With `category` it shows one folder of photos.
 * Without it, it shows filter buttons for all folders.
 * A click on a photo opens it large in the viewer.
 */
export default function Gallery({ category }) {
  const { t, n } = useLang();
  const [filter, setFilter] = useState('all');
  const [open, setOpen] = useState(false);
  const [viewing, setViewing] = useState(null); // index of the photo in the viewer

  const active = category ?? filter;
  const photos = active === 'all' ? allPhotos : photosOf(active);
  const shown = active === 'all' && !open ? photos.slice(0, FIRST) : photos;
  const move = useCallback(
    (step) => setViewing((i) => (i == null ? i : (i + step + photos.length) % photos.length)),
    [photos.length],
  );
  const close = useCallback(() => setViewing(null), []);
  if (!photos.length) return null;

  const tabs = [
    { key: 'all', label: b('All', 'ទាំងអស់'), count: allPhotos.length },
    ...Object.entries(categories).map(([key, value]) => ({ key, label: value.label, count: photosOf(key).length })),
  ].filter((tab) => tab.count > 0);

  return (
    <div className="ed-gallery">
      {!category && (
        <div className="ed-filters" role="group" aria-label={t(b('Filter photos', 'ជ្រើសរើសរូបថត'))}>
          {tabs.map((tab) => (
            <button key={tab.key} type="button" aria-pressed={filter === tab.key} onClick={() => { setFilter(tab.key); setViewing(null); }}>
              {t(tab.label)} <sup>{n(tab.count)}</sup>
            </button>
          ))}
        </div>
      )}

      <ul className="ed-photos" key={active}>
        {shown.map((photo, i) => (
          <li key={photo.src} className={`ed-photo c-${photo.category}`}>
            <button
              type="button"
              className="ed-photo-btn"
              onClick={() => setViewing(i)}
              aria-label={`${t(b('Enlarge photo', 'ពង្រីករូបថត'))}: ${t(categories[photo.category].alt)}`}
            >
              {/* The first tile is large, so it uses the full photo. */}
              <img src={i === 0 ? photo.src : photo.thumb} alt="" loading="lazy" decoding="async" />
            </button>
            {!category && <span className="ed-photo-tag">{t(categories[photo.category].label)}</span>}
          </li>
        ))}
      </ul>

      {active === 'all' && !open && photos.length > FIRST && (
        <button type="button" className="ed-more" onClick={() => setOpen(true)}>
          {t(b('Show all', 'បង្ហាញទាំងអស់'))} {n(photos.length)} {t(b('photos', 'រូប'))}
        </button>
      )}

      <Lightbox photos={photos} index={viewing} onClose={close} onMove={move} />
    </div>
  );
}
