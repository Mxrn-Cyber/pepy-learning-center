import { useEffect, useRef } from 'react';
import { useLang } from '../i18n/LangContext.jsx';
import { b } from '../i18n/ui.js';
import { categories } from '../data/photos.js';

/**
 * Full-screen photo viewer. `index` is the photo to show, or null when closed.
 * Close with the X button, the Esc key, or a click outside the photo.
 * The arrow keys and the arrow buttons move to the next photo.
 */
export default function Lightbox({ photos, index, onClose, onMove }) {
  const { t, n } = useLang();
  const dialog = useRef(null);
  const open = index != null;

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    if (open && !el.open) el.showModal();
    if (!open && el.open) el.close();
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key === 'ArrowRight') onMove(1);
      if (event.key === 'ArrowLeft') onMove(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onMove]);

  const photo = open ? photos[index] : null;

  return (
    <dialog
      ref={dialog}
      className="lightbox"
      aria-label={t(b('Photo viewer', 'កម្មវិធីមើលរូបថត'))}
      onClose={onClose}
      onClick={(event) => event.target === dialog.current && onClose()}
    >
      {photo && (
        <>
          <img src={photo.src} alt={t(categories[photo.category].alt)} />
          <div className={`lightbox-bar c-${photo.category}`}>
            <span className="lightbox-info">
              <i aria-hidden="true" />
              {t(categories[photo.category].label)} · {n(index + 1)}/{n(photos.length)}
            </span>
            <button type="button" onClick={() => onMove(-1)} aria-label={t(b('Previous photo', 'រូបថតមុន'))}>←</button>
            <button type="button" onClick={() => onMove(1)} aria-label={t(b('Next photo', 'រូបថតបន្ទាប់'))}>→</button>
            <button type="button" onClick={onClose} aria-label={t(b('Close', 'បិទ'))}>✕</button>
          </div>
        </>
      )}
    </dialog>
  );
}
