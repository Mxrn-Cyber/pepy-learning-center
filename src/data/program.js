// Program-level content.
// Sources: Learning Center Curriculum 2026–2027 (sections 1, 2, 7, 8)
// and the Learning Center program slides (overview, structure, recruitment, impact).
import { b } from '../i18n/ui.js';

export const goal = b(
  'To increase access to skilled employment for young Cambodians.',
  'ដើម្បីបង្កើនលទ្ធភាពឱ្យយុវជនកម្ពុជាទទួលបានការងារប្រកបដោយជំនាញ។',
);

export const outcome = b(
  'Learning Center students will use technology with confidence, communicate fluently in English, and apply the skills they learn in each project. After they finish, they will have the job-ready skills needed to get skilled work with a good income, or to continue to university or vocational training.',
  'សិស្សមជ្ឈមណ្ឌលបណ្ដុះបណ្ដាលនឹងអាចប្រើប្រាស់បច្ចេកវិទ្យាប្រកបដោយទំនុកចិត្ត ប្រាស្រ័យទាក់ទងជាភាសាអង់គ្លេសបានយ៉ាងស្ទាត់ជំនាញ និងអនុវត្តជំនាញដែលបានរៀនពីគម្រោងនីមួយៗ។ បន្ទាប់ពីបញ្ចប់ការសិក្សា ពួកគេនឹងមានជំនាញត្រៀមខ្លួនសម្រាប់ការងារ ដែលចាំបាច់ដើម្បីទទួលបានការងារជំនាញដែលមានប្រាក់ចំណូលល្អ ឬបន្តការសិក្សានៅសាកលវិទ្យាល័យ ឬសាលាបណ្ដុះបណ្ដាលវិជ្ជាជីវៈ។',
);

export const overview = b(
  'The PEPY Learning Center runs one integrated curriculum from November 2026 to September 2027, built from three courses: English Proficiency, Information and Communications Technology (ICT), and Youth Empowerment (YE). Together they prepare youth to communicate with confidence, use technology for study and work, and plan their careers.',
  'មជ្ឈមណ្ឌលបណ្ដុះបណ្ដាលផេពភី ដំណើរការកម្មវិធីសិក្សារួមមួយ ចាប់ពីខែវិច្ឆិកា ឆ្នាំ២០២៦ ដល់ខែកញ្ញា ឆ្នាំ២០២៧ ដែលមានវគ្គសិក្សាបី៖ ថ្នាក់ជំនាញភាសាអង់គ្លេស ថ្នាក់ព័ត៌មានវិទ្យា និងសារគមនាគមន៍ និងថ្នាក់កសាងសមត្ថភាពយុវជន។ វគ្គទាំងបីរួមគ្នារៀបចំយុវជនឱ្យចេះប្រាស្រ័យទាក់ទងដោយទំនុកចិត្ត ប្រើប្រាស់បច្ចេកវិទ្យាសម្រាប់ការសិក្សា និងការងារ និងរៀបចំផែនការអាជីពរបស់ខ្លួន។',
);

export const journey = b(
  "Explore the journey of PEPY's Learning Center Program, from our goals and activities to our target areas and beneficiaries, and see how education can change the lives of young people and their communities.",
  'ស្វែងយល់ពីដំណើររបស់គម្រោងមជ្ឈមណ្ឌលបណ្ដុះបណ្ដាលផេពភី ចាប់ពីគោលបំណង សកម្មភាព តំបន់គោលដៅ រហូតដល់អ្នកទទួលផល ដើម្បីមើលឃើញថា ការអប់រំអាចផ្លាស់ប្ដូរជីវិតយុវជន និងសហគមន៍បានយ៉ាងដូចម្ដេច។',
);

export const homeStats = [
  { value: 3, label: b('Courses', 'វគ្គសិក្សា') },
  { value: 11, label: b('Months', 'ខែ') },
  { value: 4, label: b('Quarters', 'ត្រីមាស') },
  { value: 4, label: b('Curriculum goals', 'គោលដៅកម្មវិធីសិក្សា') },
];

// Curriculum section 2.
export const goals = [
  {
    title: b('Communicate with confidence', 'ប្រាស្រ័យទាក់ទងដោយទំនុកចិត្ត'),
    can: b(
      'Speak, listen, read, and write in English at their level, and speak up in front of groups.',
      'និយាយ ស្ដាប់ អាន និងសរសេរភាសាអង់គ្លេសតាមកម្រិតរបស់ខ្លួន និងហ៊ាននិយាយនៅមុខក្រុម។',
    ),
    main: 'english',
    support: b('YE (public speaking, debate)', 'ថ្នាក់កសាងសមត្ថភាពយុវជន (ការនិយាយជាសាធារណៈ ការជជែកដេញដោល)'),
  },
  {
    title: b('Use technology for study and work', 'ប្រើប្រាស់បច្ចេកវិទ្យាសម្រាប់ការសិក្សា និងការងារ'),
    can: b(
      'Type in Khmer and English, and use Word, Excel, PowerPoint, Canva, CapCut, email, and Google Drive.',
      'វាយអក្សរខ្មែរ និងអង់គ្លេស ហើយប្រើ Word, Excel, PowerPoint, Canva, CapCut, អ៊ីមែល និង Google Drive។',
    ),
    main: 'ict',
    support: b('English (formal emails)', 'ថ្នាក់ជំនាញភាសាអង់គ្លេស (អ៊ីមែលផ្លូវការ)'),
  },
  {
    title: b('Know themselves and set goals', 'ស្គាល់ខ្លួនឯង និងកំណត់គោលដៅ'),
    can: b(
      'Identify strengths, set SMART goals, manage emotions, and work well in a team.',
      'ស្គាល់ចំណុចខ្លាំង កំណត់គោលដៅ SMART គ្រប់គ្រងអារម្មណ៍ និងធ្វើការជាក្រុមបានល្អ។',
    ),
    main: 'ye',
    support: b('ICT (personal presentation)', 'ថ្នាក់ព័ត៌មានវិទ្យា និងសារគមនាគមន៍ (បទបង្ហាញផ្ទាល់ខ្លួន)'),
  },
  {
    title: b('Be ready for jobs', 'ត្រៀមខ្លួនសម្រាប់ការងារ'),
    can: b(
      'Write a CV and cover letter, research jobs, handle interviews, and stay safe online.',
      'សរសេរ CV និងលិខិតសុំការងារ ស្រាវជ្រាវរកការងារ ឆ្លើយសម្ភាសន៍ និងរក្សាសុវត្ថិភាពលើអ៊ីនធឺណិត។',
    ),
    main: 'ye',
    support: b('English and ICT (CVs, job applications)', 'ថ្នាក់ជំនាញភាសាអង់គ្លេស និងថ្នាក់ព័ត៌មានវិទ្យា និងសារគមនាគមន៍ (CV និងពាក្យសុំការងារ)'),
  },
];

// Curriculum section 1: the job-readiness link, March to July.
export const jobReadiness = {
  text: b(
    'The strongest link is job readiness. Between March and July, youth work on the same goal in all three courses.',
    'ចំណុចភ្ជាប់ដ៏រឹងមាំបំផុតគឺការត្រៀមខ្លួនសម្រាប់ការងារ។ ចន្លោះខែមីនា ដល់ខែកក្កដា យុវជនធ្វើការលើគោលដៅតែមួយក្នុងវគ្គទាំងបី។',
  ),
  steps: [
    { course: 'english', text: b('Write CVs and formal emails in English.', 'សរសេរ CV និងអ៊ីមែលផ្លូវការជាភាសាអង់គ្លេស។') },
    { course: 'ict', text: b('Build their CV in Canva and Word.', 'បង្កើត CV របស់ខ្លួនក្នុង Canva និង Word។') },
    { course: 'ye', text: b('Practice CV writing and mock interviews.', 'ហាត់សរសេរ CV និងសម្ភាសន៍សាកល្បង។') },
  ],
};

// Slide "Learning Center Structure".
export const structure = [
  {
    course: 'ye',
    name: b('Youth Empowerment (YE) Project', 'គម្រោងកសាងសមត្ថភាពយុវជន'),
    does: b(
      'Soft skill training and career planning.',
      'ការពង្រឹងជំនាញទន់ (ភាពជាអ្នកដឹកនាំ ការគិតស៊ីជម្រៅ ការធ្វើការជាក្រុម...) និងតម្រង់ទិសការងារ។',
    ),
  },
  {
    course: 'english',
    name: b('English Learning Project (ELP)', 'គម្រោងភាសាអង់គ្លេស'),
    does: b(
      'Regular class, exchange programs, and English Learning Club.',
      'ថ្នាក់រៀនប្រចាំថ្ងៃ កម្មវិធីផ្លាស់ប្ដូរបទពិសោធ និងក្លិបសិក្សាភាសាអង់គ្លេស។',
    ),
  },
  {
    course: 'ict',
    name: b('Information and Communication Technology (ICT) Project', 'គម្រោងព័ត៌មានវិទ្យា និងសារគមនាគមន៍'),
    does: b(
      'Regular class, ICT Talk, and the Future is Bright Computer Lab.',
      'ថ្នាក់រៀនប្រចាំថ្ងៃ វេទិកាចែករំលែកពីបច្ចេកវិទ្យា និងគម្រោងកុំព្យូទ័រអនាគតប្រសើរ។',
    ),
  },
];

// Slides "Recruitment Process" and "Recruitment Criteria".
export const recruitment = {
  steps: [
    b('Announcement and Application Stage', 'ការផ្សព្វផ្សាយ ទទួល និងដាក់ពាក្យ'),
    b('Interview Stage', 'ចូលរួមធ្វើការសម្ភាសន៍'),
    b('Youth Welcoming Day', 'ចុះកិច្ចព្រមព្រៀង (Youth Welcoming Day)'),
  ],
  criteria: [
    b('Passed or failed the upper secondary exam (Grade 12).', 'ជាប់ ឬធ្លាក់មធ្យមសិក្សាទុតិយភូមិ (ថ្នាក់ទី១២)។'),
    b(
      'Strong commitment to study full time for one year, Monday to Friday.',
      'មានការប្ដេជ្ញាចិត្តខ្ពស់ក្នុងការសិក្សាពេញម៉ោងរយៈពេលមួយឆ្នាំ ចាប់ពីថ្ងៃចន្ទ ដល់ថ្ងៃសុក្រ។',
    ),
    b("Follow PEPY's guidance and policies.", 'គោរពតាមការណែនាំ និងគោលនយោបាយរបស់ផេពភី។'),
    b(
      'A parent or guardian joins PEPY events at least twice a year: the first gathering and the graduation event.',
      'អាណាព្យាបាលត្រូវចូលរួមកម្មវិធីរបស់ផេពភីយ៉ាងតិចពីរដងក្នុងមួយឆ្នាំ ក្នុងព្រឹត្តិការណ៍ជួបជុំដំបូង និងព្រឹត្តិការណ៍បញ្ចប់ការសិក្សា។',
    ),
  ],
};

// Curriculum section 7.
export const teaching = {
  intro: b(
    'All three courses share the same learning approach: active, friendly classrooms where youth help each other and no one is left behind.',
    'វគ្គទាំងបីប្រើវិធីសាស្ត្ររៀនដូចគ្នា៖ ថ្នាក់រៀនសកម្ម និងរួសរាយ ដែលយុវជនជួយគ្នាទៅវិញទៅមក ហើយគ្មាននរណាម្នាក់ត្រូវទុកចោលនៅក្រោយ។',
  ),
  principles: [
    b('Youth are placed in classes by their current level.', 'យុវជនត្រូវបានចាត់ចូលថ្នាក់តាមកម្រិតបច្ចុប្បន្នរបស់ខ្លួន។'),
    b(
      'Lessons mix theory with games, group work, projects, and presentations.',
      'មេរៀនលាយបញ្ចូលទ្រឹស្ដីជាមួយហ្គេម ការងារជាក្រុម គម្រោង និងបទបង្ហាញ។',
    ),
    b(
      'Youth practice at home with borrowed books (English) or computers (ICT) and research homework (YE).',
      'យុវជនហាត់នៅផ្ទះដោយខ្ចីសៀវភៅ (ភាសាអង់គ្លេស) ឬកុំព្យូទ័រ (ព័ត៌មានវិទ្យា) និងធ្វើកិច្ចការស្រាវជ្រាវ (កសាងសមត្ថភាពយុវជន)។',
    ),
    b(
      'Teachers give individual support, with help from assistants or volunteers where available.',
      'គ្រូជួយយុវជនម្នាក់ៗ ដោយមានជំនួយពីជំនួយការ ឬអ្នកស្ម័គ្រចិត្ត នៅពេលមាន។',
    ),
  ],
};

// Slide "Total of Beneficiary".
export const beneficiaries = [
  { value: 700, label: b('Learning Center students', 'សិស្សមជ្ឈមណ្ឌលសរុប') },
  { value: 469, label: b('Females', 'សិស្សស្រី') },
  { value: 15, label: b('Promotion now (current group)', 'ជំនាន់បច្ចុប្បន្ន') },
  { value: 60, label: b('Students learning now', 'សិស្សកំពុងសិក្សា') },
];

// Slide "Program Achievement (Impact)". Each indicator has a result and a target.
export const impact = [
  { label: b('Employment rate', 'អត្រាមានការងារធ្វើ'), result: '75%', target: '75%', period: b('Annually', 'ប្រចាំឆ្នាំ') },
  {
    label: b('Alumni who pursue higher education', 'អតីតសិស្សដែលបន្តការសិក្សាថ្នាក់ឧត្ដមសិក្សា'),
    result: '90%',
    target: '85%',
    period: b('Annually', 'ប្រចាំឆ្នាំ'),
  },
  {
    label: b(
      'Alumni who applied the English, ICT, and soft skills they learned at the Learning Center in their higher education',
      'អតីតសិស្សដែលប្រើជំនាញភាសាអង់គ្លេស ព័ត៌មានវិទ្យា និងជំនាញទន់ ដែលបានរៀននៅមជ្ឈមណ្ឌល ក្នុងការសិក្សាថ្នាក់ឧត្ដមសិក្សា',
    ),
    result: '86%',
    target: '85%',
    period: '2026',
  },
  {
    label: b(
      'Alumni who applied the English, ICT, and soft skills they learned at the Learning Center in their employment',
      'អតីតសិស្សដែលប្រើជំនាញភាសាអង់គ្លេស ព័ត៌មានវិទ្យា និងជំនាញទន់ ដែលបានរៀននៅមជ្ឈមណ្ឌល ក្នុងការងាររបស់ខ្លួន',
    ),
    result: '83%',
    target: '85%',
    period: '2026',
  },
  {
    label: b(
      'Alumni who were satisfied with their employment conditions',
      'អតីតសិស្សដែលពេញចិត្តនឹងលក្ខខណ្ឌការងាររបស់ខ្លួន',
    ),
    result: '72%',
    target: '80%',
    period: '2026',
  },
];

export const policy = b(
  'PEPY Empowering Youth reserves the right to adjust this curriculum when needed.',
  'អង្គការផេពភី រក្សាសិទ្ធិកែសម្រួលកម្មវិធីសិក្សានេះនៅពេលចាំបាច់។',
);

export const contact = {
  phones: ['(0)68 251 790', '(0)17 737 519'],
  email: 'contact@pepyempoweringyouth.org',
  website: 'https://www.pepyempoweringyouth.org',
};
