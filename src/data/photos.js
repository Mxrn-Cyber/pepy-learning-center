// Photos are read from src/assets/photos/ at build time.
// Add or remove files there and the site updates by itself.
import { b } from '../i18n/ui.js';

const galleryFiles = import.meta.glob('../assets/photos/gallery/*/*.{jpg,jpeg,png,webp}', { eager: true, import: 'default' });
const thumbFiles = import.meta.glob('../assets/photos/thumbs/*/*.{jpg,jpeg,png,webp}', { eager: true, import: 'default' });
const courseFiles = import.meta.glob('../assets/photos/courses/*.{jpg,jpeg,png,webp}', { eager: true, import: 'default' });
const teamFiles = import.meta.glob('../assets/photos/team/*.{jpg,jpeg,png,webp}', { eager: true, import: 'default' });

const fileName = (path) => path.split('/').pop().replace(/\.\w+$/, '');
const byName = (files) => Object.fromEntries(Object.keys(files).map((path) => [fileName(path), files[path]]));

export const categories = {
  program: {
    label: b('Program', 'កម្មវិធី'),
    alt: b('Youth at a PEPY Learning Center activity', 'យុវជនក្នុងសកម្មភាពរបស់មជ្ឈមណ្ឌលបណ្ដុះបណ្ដាលផេពភី'),
  },
  english: {
    label: b('English', 'ភាសាអង់គ្លេស'),
    alt: b('English class activity at the PEPY Learning Center', 'សកម្មភាពថ្នាក់ភាសាអង់គ្លេស នៅមជ្ឈមណ្ឌលបណ្ដុះបណ្ដាលផេពភី'),
  },
  ict: {
    label: b('ICT', 'ព័ត៌មានវិទ្យា'),
    alt: b('ICT class activity at the PEPY Learning Center', 'សកម្មភាពថ្នាក់ព័ត៌មានវិទ្យា និងសារគមនាគមន៍ នៅមជ្ឈមណ្ឌលបណ្ដុះបណ្ដាលផេពភី'),
  },
  ye: {
    label: b('Youth Empowerment', 'សមត្ថភាពយុវជន'),
    alt: b('Youth Empowerment activity at the PEPY Learning Center', 'សកម្មភាពកសាងសមត្ថភាពយុវជន នៅមជ្ឈមណ្ឌលបណ្ដុះបណ្ដាលផេពភី'),
  },
};

// thumbs/<folder>/<name> is the small copy of gallery/<folder>/<name>. It is optional:
// a photo without a small copy uses the full photo in the grid too.
const thumbKey = (path) => path.split('/').slice(-2).join('/').replace(/\.\w+$/, '');
const thumbs = Object.fromEntries(Object.keys(thumbFiles).map((path) => [thumbKey(path), thumbFiles[path]]));

const sorted = Object.keys(galleryFiles)
  .sort()
  .map((path) => ({
    src: galleryFiles[path], // full photo: the viewer and big tiles
    thumb: thumbs[thumbKey(path)] ?? galleryFiles[path], // small copy: the grid
    category: path.split('/').at(-2),
  }))
  .filter((photo) => categories[photo.category]);

export const photosOf = (category) => sorted.filter((photo) => photo.category === category);

// "All" mixes the folders: first photo of each, then the second of each, and so on.
export const allPhotos = (() => {
  const groups = Object.keys(categories).map(photosOf);
  const mixed = [];
  for (let i = 0; i < Math.max(0, ...groups.map((g) => g.length)); i += 1) {
    groups.forEach((group) => group[i] && mixed.push(group[i]));
  }
  return mixed;
})();

/** The large photo at the top of the home page: gallery/program/02, or the first photo there is. */
export const heroPhoto = (photosOf('program')[1] ?? allPhotos[0])?.src;

const coursePhotos = byName(courseFiles);
export const coursePhoto = (slug) => coursePhotos[slug];

const teamPhotos = byName(teamFiles);
export const teamPhoto = (name) => teamPhotos[name];
