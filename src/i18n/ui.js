// Short interface text. Every entry is { en, km }.
export const b = (en, km) => ({ en, km });

export const SITE = {
  name: b("PEPY Learning Center", "មជ្ឈមណ្ឌលបណ្ដុះបណ្ដាលផេពភី"),
  sub: b("Curriculum 2026–2027", "កម្មវិធីសិក្សា ២០២៦–២០២៧"),
  org: b("PEPY Empowering Youth", "ផេពភី លើកកម្ពស់យុវជន"),
  place: b(
    "PEPY Learning Center · Siem Reap",
    "មជ្ឈមណ្ឌលបណ្ដុះបណ្ដាលផេពភី · សៀមរាប",
  ),
  year: b("Program year 2026–2027", "ឆ្នាំសិក្សា ២០២៦–២០២៧"),
  period: b("Nov 2026 – Sep 2027", "វិច្ឆិកា ២០២៦ – កញ្ញា ២០២៧"),
  description: b(
    "PEPY Learning Center Curriculum 2026–2027: English Proficiency, ICT, and Youth Empowerment for youth in Siem Reap.",
    "កម្មវិធីសិក្សាមជ្ឈមណ្ឌលបណ្ដុះបណ្ដាលផេពភី ២០២៦–២០២៧៖ ថ្នាក់ជំនាញភាសាអង់គ្លេស ថ្នាក់ព័ត៌មានវិទ្យា និងសារគមនាគមន៍ និងថ្នាក់កសាងសមត្ថភាពយុវជន នៅខេត្តសៀមរាប។",
  ),
  typingUrl: "https://typing-3d-2.laothomorn.workers.dev/",
};

// The menu. An item with `children` is a dropdown list.
export const NAV = [
  { to: "/", label: b("Home", "ទំព័រដើម"), end: true },
  { to: "/program", label: b("Program", "កម្មវិធី") },
  {
    label: b("Classes", "ថ្នាក់រៀន"),
    base: "/courses", // the dropdown is marked as active on every page under this path
    children: [
      {
        to: "/courses/english",
        course: "english",
        label: b("English Proficiency", "ថ្នាក់ជំនាញភាសាអង់គ្លេស"),
      },
      {
        to: "/courses/ict",
        course: "ict",
        label: b("ICT", "ថ្នាក់ព័ត៌មានវិទ្យា និងសារគមនាគមន៍"),
      },
      {
        to: "/courses/ye",
        course: "ye",
        label: b("Youth Empowerment", "ថ្នាក់កសាងសមត្ថភាពយុវជន"),
      },
    ],
  },
  { to: "/calendar", label: b("Calendar", "ប្រតិទិន") },
  { to: "/team", label: b("Team", "ក្រុមការងារ") },
];
// Every page link in one flat list (used by the footer).
export const NAV_LINKS = NAV.flatMap((item) => item.children ?? [item]);

export const MONTHS = {
  nov: b("November", "វិច្ឆិកា"),
  dec: b("December", "ធ្នូ"),
  jan: b("January", "មករា"),
  feb: b("February", "កុម្ភៈ"),
  mar: b("March", "មីនា"),
  apr: b("April", "មេសា"),
  may: b("May", "ឧសភា"),
  jun: b("June", "មិថុនា"),
  jul: b("July", "កក្កដា"),
  aug: b("August", "សីហា"),
  sep: b("September", "កញ្ញា"),
};

// Month order of the program year, with the calendar month number (0 = January).
export const YEAR_MONTHS = [
  { key: "nov", month: 10, year: 2026 },
  { key: "dec", month: 11, year: 2026 },
  { key: "jan", month: 0, year: 2027 },
  { key: "feb", month: 1, year: 2027 },
  { key: "mar", month: 2, year: 2027 },
  { key: "apr", month: 3, year: 2027 },
  { key: "may", month: 4, year: 2027 },
  { key: "jun", month: 5, year: 2027 },
  { key: "jul", month: 6, year: 2027 },
  { key: "aug", month: 7, year: 2027 },
  { key: "sep", month: 8, year: 2027 },
];

// Tests and other fixed points in the year.
export const MARKS = {
  pre: b("Pre-test", "តេស្តមុន"),
  mid1: b("Midterm Test I", "ប្រឡងពាក់កណ្ដាលវគ្គលើកទី ១"),
  prog: b("Progress test", "តេស្តវឌ្ឍនភាព"),
  mid2: b("Midterm Test II", "ប្រឡងពាក់កណ្ដាលវគ្គលើកទី ២"),
  post: b("Post-test", "តេស្តក្រោយ"),
  contest: b("English Speaking Contest", "ការប្រកួតនិយាយភាសាអង់គ្លេស"),
  rubric: b("Rubric Evaluation", "ការវាយតម្លៃ Rubric"),
  rubricFinal: b("Final Rubric Evaluation", "ការវាយតម្លៃ Rubric ចុងក្រោយ"),
  review: b("Review", "រំលឹកមេរៀន"),
  reviewMid1: b(
    "Review and Midterm Test I",
    "រំលឹកមេរៀន និងប្រឡងពាក់កណ្ដាលវគ្គលើកទី ១",
  ),
  reviewProg: b("Review and Progress Test", "រំលឹកមេរៀន និងតេស្តវឌ្ឍនភាព"),
  holiday: b("Khmer New Year holiday", "ឈប់សម្រាកបុណ្យចូលឆ្នាំខ្មែរ"),
};

export const UI = {
  theme: b("Theme", "ពណ៌ផ្ទៃ"),
  themeAuto: b("Auto", "ស្វ័យប្រវត្តិ"),
  themeLight: b("Light", "ភ្លឺ"),
  themeDark: b("Dark", "ងងឹត"),
  language: b("Language", "ភាសា"),
  skip: b("Skip to content", "រំលងទៅខ្លឹមសារ"),
  mainNav: b("Main", "ម៉ឺនុយចម្បង"),
  viewCourse: b("View course", "មើលវគ្គនេះ"),
  contactUs: b("Contact", "ទំនាក់ទំនង"),
  supportOnly: b("Supporting activities", "សកម្មភាពគាំទ្រ"),
  toConfirm: b("To confirm", "រង់ចាំបញ្ជាក់"),
  notStated: b("Not stated", "មិនបានបញ្ជាក់"),
  now: b("Now", "ឥឡូវ"),
  week: b("Week", "សប្ដាហ៍ទី"),
  weeks: b("Weeks", "សប្ដាហ៍ទី"),
  unit: b("Unit", "មេរៀនទី"),
  units: b("Units", "មេរៀនទី"),
  lesson: b("Lesson", "មេរៀនទី"),
  lessons: b("Lessons", "មេរៀនទី"),
  theme1to3: b("Theme", "ប្រធានបទទី"),
  teacher: b("Teacher", "គ្រូបង្រៀន"),
  mainCourse: b("Main course", "វគ្គចម្បង"),
  supporting: b("Supporting course", "វគ្គគាំទ្រ"),
  prevCourse: b("Previous course", "វគ្គមុន"),
  nextCourse: b("Next course", "វគ្គបន្ទាប់"),
  contact: b("Contact", "ទំនាក់ទំនង"),
  source: b(
    "Content from the PEPY Learning Center Curriculum 2026–2027 and the Learning Center program slides.",
    "ខ្លឹមសារដកស្រង់ពីកម្មវិធីសិក្សាមជ្ឈមណ្ឌលបណ្ដុះបណ្ដាលផេពភី ២០២៦–២០២៧ និងស្លាយកម្មវិធីមជ្ឈមណ្ឌល។",
  ),
  notFound: b("Page not found", "រកមិនឃើញទំព័រនេះទេ"),
  backHome: b("Back to home", "ត្រឡប់ទៅទំព័រដើម"),
};

/**
 * Turn [['feb', '4'], ['mar', '2']] into "February, Week 4 – March, Week 2".
 * A part without a week is only the month name.
 */
export function formatWhen(when, { t, n }) {
  return when
    .map(([month, week]) => {
      const name = t(MONTHS[month]);
      if (!week) return name;
      const label = t(/[–-]/.test(week) ? UI.weeks : UI.week);
      return `${name}${t(b(",", ""))} ${label} ${n(week)}`;
    })
    .join(" – ");
}
