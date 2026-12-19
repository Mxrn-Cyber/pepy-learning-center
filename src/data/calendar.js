// Year calendar and assessment plan. Source: curriculum sections 3 and 7.
import { b } from '../i18n/ui.js';

export const calendarIntro = b(
  'All three courses run from November to September. English and ICT meet daily in short sessions, while YE meets two times a week for a longer lesson.',
  'វគ្គទាំងបីប្រព្រឹត្តទៅចាប់ពីខែវិច្ឆិកា ដល់ខែកញ្ញា។ ថ្នាក់ជំនាញភាសាអង់គ្លេស និងថ្នាក់ព័ត៌មានវិទ្យា និងសារគមនាគមន៍ រៀនរាល់ថ្ងៃក្នុងម៉ោងខ្លី ចំណែកថ្នាក់កសាងសមត្ថភាពយុវជន រៀនពីរដងក្នុងមួយសប្ដាហ៍ក្នុងម៉ោងវែងជាង។',
);

export const quarters = {
  text: b(
    'Each course runs in four quarters. Classes pause for public holidays and Khmer New Year (April, Week 3).',
    'វគ្គនីមួយៗចែកជា ៤ ត្រីមាស។ ថ្នាក់រៀនផ្អាកនៅថ្ងៃឈប់សម្រាកសាធារណៈ និងបុណ្យចូលឆ្នាំខ្មែរ (ខែមេសា សប្ដាហ៍ទី ៣)។',
  ),
  starts: [
    b('November', 'វិច្ឆិកា'),
    b('February 1', '១ កុម្ភៈ'),
    b('May 1', '១ ឧសភា'),
    b('August 1', '១ សីហា'),
  ],
};

// Cell parts: u = units, l = lessons, m = a test or event (see MARKS), th = YE theme,
// s = supporting activities only, c = to confirm.
const u = (v) => ({ u: v });
const l = (v) => ({ l: v });
const m = (v) => ({ m: v });
const th = (v) => ({ th: v });
const s = { s: true };

export const columns = [
  { key: 'beginner', course: 'english', label: b('English (Beginner)', 'ថ្នាក់ជំនាញភាសាអង់គ្លេស (ចាប់ផ្ដើម)') },
  { key: 'elementary', course: 'english', label: b('English (Elementary)', 'ថ្នាក់ជំនាញភាសាអង់គ្លេស (បឋម)') },
  { key: 'ict', course: 'ict', label: b('ICT', 'ថ្នាក់ព័ត៌មានវិទ្យា និងសារគមនាគមន៍') },
  { key: 'ye', course: 'ye', label: b('Youth Empowerment', 'ថ្នាក់កសាងសមត្ថភាពយុវជន') },
];

// "Year at a glance". The months follow the course outlines in src/data/courses/.
export const yearAtAGlance = [
  { month: 'nov', beginner: [m('pre'), u('1')], elementary: [m('pre'), u('1')], ict: [m('pre'), u('1–2')], ye: [l('1–3'), th(1)] },
  { month: 'dec', beginner: [u('2–3')], elementary: [u('2–3')], ict: [u('3')], ye: [l('4–5')] },
  { month: 'jan', beginner: [u('4–5'), m('mid1')], elementary: [u('4–6'), m('mid1')], ict: [u('4'), m('mid1')], ye: [l('6–7'), th(2)] },
  { month: 'feb', beginner: [u('6')], elementary: [m('mid1')], ict: [u('5–6')], ye: [l('8')] },
  { month: 'mar', beginner: [u('7'), m('prog')], elementary: [u('7–8'), m('prog')], ict: [u('6–7')], ye: [s] },
  { month: 'apr', beginner: [u('8')], elementary: [u('9–10')], ict: [u('7'), m('prog')], ye: [l('9–10'), th(3)] },
  { month: 'may', beginner: [u('9–10')], elementary: [u('11–12')], ict: [u('7–8')], ye: [s] },
  { month: 'jun', beginner: [u('11–12'), m('mid2')], elementary: [u('13'), m('mid2')], ict: [u('8'), m('mid2')], ye: [l('11–12')] },
  { month: 'jul', beginner: [u('13–14')], elementary: [u('14–20'), { c: true }], ict: [u('9')], ye: [l('13')] },
  { month: 'aug', beginner: [u('15–16'), m('contest')], elementary: [m('contest')], ict: [u('9–10')], ye: [l('14–15')] },
  { month: 'sep', beginner: [u('17–20'), m('post')], elementary: [m('post')], ict: [u('10'), m('post')], ye: [l('16'), m('rubric')] },
];

// Shared by English and ICT.
export const weights = [
  { label: b('Class participation', 'ការចូលរួមក្នុងថ្នាក់'), value: 10 },
  { label: b('Class attendance', 'វត្តមាន'), value: 20 },
  { label: b('Mini project or presentation', 'គម្រោងតូច ឬបទបង្ហាញ'), value: 20 },
  { label: b('Homework', 'កិច្ចការផ្ទះ'), value: 20 },
  { label: b('Pre-test, progress test, midterms, and post-test', 'តេស្តមុន តេស្តវឌ្ឍនភាព ប្រឡងពាក់កណ្ដាលវគ្គ និងតេស្តក្រោយ'), value: 30 },
];

export const assessmentPlan = {
  intro: b(
    'English and ICT use the same weighted criteria, so results can be compared across the two courses. YE uses a Rubric Evaluation instead.',
    'ថ្នាក់ជំនាញភាសាអង់គ្លេស និងថ្នាក់ព័ត៌មានវិទ្យា និងសារគមនាគមន៍ ប្រើលក្ខណៈវិនិច្ឆ័យ និងទម្ងន់ពិន្ទុដូចគ្នា ដូច្នេះលទ្ធផលអាចប្រៀបធៀបគ្នាបាន។ ថ្នាក់កសាងសមត្ថភាពយុវជន ប្រើការវាយតម្លៃ Rubric ជំនួសវិញ។',
  ),
  rows: [
    {
      point: b('November', 'វិច្ឆិកា'),
      english: b('Pre-test', 'តេស្តមុន'),
      ict: b('Pre-test', 'តេស្តមុន'),
      ye: b('Rubric Evaluation 1 (beginning)', 'ការវាយតម្លៃ Rubric លើកទី ១ (ដើមឆ្នាំ)'),
      yeConfirm: true,
    },
    {
      point: b('January', 'មករា'),
      english: b('Midterm Test I', 'ប្រឡងពាក់កណ្ដាលវគ្គលើកទី ១'),
      ict: b('Midterm Test I', 'ប្រឡងពាក់កណ្ដាលវគ្គលើកទី ១'),
      ye: null,
    },
    {
      point: b('March–April', 'មីនា–មេសា'),
      english: b('Progress test (March)', 'តេស្តវឌ្ឍនភាព (មីនា)'),
      ict: b('Progress test (April)', 'តេស្តវឌ្ឍនភាព (មេសា)'),
      ye: b('Rubric Evaluation 2 (middle)', 'ការវាយតម្លៃ Rubric លើកទី ២ (ពាក់កណ្ដាលឆ្នាំ)'),
      yeConfirm: true,
    },
    {
      point: b('June', 'មិថុនា'),
      english: b('Midterm Test II', 'ប្រឡងពាក់កណ្ដាលវគ្គលើកទី ២'),
      ict: b('Midterm Test II', 'ប្រឡងពាក់កណ្ដាលវគ្គលើកទី ២'),
      ye: null,
    },
    {
      point: b('September', 'កញ្ញា'),
      english: b('Post-test', 'តេស្តក្រោយ'),
      ict: b('Post-test', 'តេស្តក្រោយ'),
      ye: b('Rubric Evaluation 3 (end)', 'ការវាយតម្លៃ Rubric លើកទី ៣ (ចុងឆ្នាំ)'),
    },
  ],
  // The curriculum states a pass mark for ICT only.
  passMark: { label: b('Pass mark', 'ពិន្ទុជាប់'), ict: b('50% overall', 'ពិន្ទុសរុប ៥០%') },
  note: b(
    "The YE syllabus says the Rubric Evaluation runs at the beginning, middle, and end of the year. The months for evaluations 1 and 2 are placed to match the other courses' tests and need confirming.",
    'កម្មវិធីសិក្សាថ្នាក់កសាងសមត្ថភាពយុវជន ចែងថា ការវាយតម្លៃ Rubric ធ្វើឡើងនៅដើមឆ្នាំ ពាក់កណ្ដាលឆ្នាំ និងចុងឆ្នាំ។ ខែសម្រាប់ការវាយតម្លៃលើកទី ១ និងទី ២ ត្រូវបានដាក់ឱ្យស្របនឹងតេស្តរបស់វគ្គផ្សេងទៀត ហើយរង់ចាំការបញ្ជាក់។',
  ),
};
