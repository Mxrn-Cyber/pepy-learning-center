import english from './english.js';
import ict from './ict.js';
import ye from './ye.js';

// Order used across the site: Course 1, 2, 3 of the curriculum.
export const courses = [english, ict, ye];
export const courseBySlug = Object.fromEntries(courses.map((course) => [course.slug, course]));
