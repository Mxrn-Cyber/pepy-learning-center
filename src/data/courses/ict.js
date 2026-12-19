// Course 2: Information and Communications Technology (ICT). Source: curriculum section 5.
import { SITE, b } from '../../i18n/ui.js';

const cols = (objectives, content) => [
  { label: b('Learning objectives', 'គោលបំណងនៃការរៀន'), text: objectives },
  { label: b('Key content', 'ខ្លឹមសារសំខាន់'), text: content },
];

// The four themes named in the course description.
export const themes = {
  basics: b('Computer and internet basics', 'មូលដ្ឋានកុំព្យូទ័រ និងអ៊ីនធឺណិត'),
  office: b('Microsoft Office', 'Microsoft Office'),
  media: b('Design and video editing', 'ការរចនា និងកាត់តវីដេអូ'),
  safe: b('AI literacy and cyber security', 'ចំណេះដឹង AI និងសន្តិសុខសាយប័រ'),
};

const outline = [
  { kind: 'mark', when: [['nov', '2']], label: b('ICT Pre-test', 'តេស្តមុនថ្នាក់ព័ត៌មានវិទ្យា') },
  {
    kind: 'unit', n: '1', theme: 'basics', when: [['nov', '2–3']],
    title: b('Introduction to ICT', 'សេចក្ដីផ្ដើមអំពីព័ត៌មានវិទ្យា និងសារគមនាគមន៍ (ICT)'),
    cols: cols(
      b('Build class relationships and rules; define ICT; name computer parts; tell hardware from software.',
        'កសាងទំនាក់ទំនង និងវិន័យក្នុងថ្នាក់ ស្គាល់និយមន័យ ICT ស្គាល់ផ្នែករបស់កុំព្យូទ័រ និងបែងចែក Hardware ពី Software។'),
      b('Computer components, input and output devices, files and folders.',
        'ផ្នែករបស់កុំព្យូទ័រ ឧបករណ៍បញ្ចូល និងបញ្ចេញ ឯកសារ និងថត។'),
    ),
  },
  {
    kind: 'unit', n: '2', theme: 'basics', when: [['nov', '4']],
    title: b('Windows 10 and Windows 11', 'Windows 10 និង Windows 11'),
    cols: cols(
      b('Compare both systems; use the Start menu, taskbar, File Explorer, and Settings; organize files.',
        'ប្រៀបធៀបប្រព័ន្ធទាំងពីរ ប្រើ Start menu, Taskbar, File Explorer និង Settings ហើយរៀបចំឯកសារ។'),
      b('Snap layouts, widgets, updates, managing files.', 'Snap layouts, Widgets, ការអាប់ដេត និងការគ្រប់គ្រងឯកសារ។'),
    ),
  },
  {
    kind: 'unit', n: '3', theme: 'basics', when: [['dec', '1–2']],
    title: b('Internet, Email, and Google Drive', 'អ៊ីនធឺណិត អ៊ីមែល និង Google Drive'),
    cols: cols(
      b('Find reliable information; send professional emails; store and share files.',
        'ស្វែងរកព័ត៌មានដែលគួរឱ្យទុកចិត្ត ផ្ញើអ៊ីមែលបែបវិជ្ជាជីវៈ រក្សាទុក និងចែករំលែកឯកសារ។'),
      b('Browsers, search, Gmail, attachments, Google Drive, Google Calendar.',
        'កម្មវិធីរុករក ការស្វែងរក Gmail ឯកសារភ្ជាប់ Google Drive និង Google Calendar។'),
    ),
  },
  {
    kind: 'unit', n: '4', theme: 'safe', when: [['jan', '1–3']],
    title: b('AI Literacy', 'ចំណេះដឹងអំពី AI'),
    cols: cols(
      b('Understand AI; use AI tools responsibly; check facts and bias; protect privacy.',
        'យល់ដឹងអំពី AI ប្រើឧបករណ៍ AI ដោយទទួលខុសត្រូវ ពិនិត្យការពិត និងភាពលម្អៀង ហើយការពារឯកជនភាព។'),
      b('Prompts, fact-checking, bias, privacy, academic honesty.',
        'Prompt ការផ្ទៀងផ្ទាត់ការពិត ភាពលម្អៀង ឯកជនភាព និងភាពស្មោះត្រង់ក្នុងការសិក្សា។'),
    ),
  },
  { kind: 'mark', when: [['jan', '4']], mark: 'reviewMid1' },
  {
    kind: 'unit', n: '5', theme: 'office', when: [['feb', '1–3']],
    title: b('PowerPoint and Google Slides', 'PowerPoint និង Google Slides'),
    cols: cols(
      b('Design clear slides; present with confidence; make a personal presentation.',
        'រចនាស្លាយឱ្យច្បាស់ ធ្វើបទបង្ហាញដោយទំនុកចិត្ត និងបង្កើតបទបង្ហាញផ្ទាល់ខ្លួន។'),
      b('Layouts, themes, transitions, animations, presentation skills.',
        'ប្លង់ ធីម Transition, Animation និងជំនាញធ្វើបទបង្ហាញ។'),
    ),
  },
  {
    kind: 'unit', n: '6', theme: 'media', when: [['feb', '4'], ['mar', '2']],
    title: 'Canva',
    cols: cols(
      b('Design brochures, posters, business cards, and social media posts; create a CV.',
        'រចនាខិត្តប័ណ្ណ ផូស្ទ័រ នាមប័ណ្ណ និងការប្រកាសលើបណ្ដាញសង្គម ហើយបង្កើត CV។'),
      b('Templates, frames, elements, animation, export.', 'Template, Frame, Element, Animation និងការនាំចេញ។'),
    ),
  },
  {
    kind: 'unit', n: '7a', theme: 'office', when: [['mar', '3'], ['apr', '1']],
    title: b('Word: Basics, Khmer Typing, and Layout', 'Word៖ មូលដ្ឋាន វាយអក្សរខ្មែរ និងប្លង់'),
    cols: cols(
      b('Type and format documents in English and Khmer; write a formal letter.',
        'វាយ និងរៀបចំឯកសារជាភាសាអង់គ្លេស និងខ្មែរ ហើយសរសេរលិខិតផ្លូវការ។'),
      b('Formatting, Khmer Unicode, columns, tabs, borders.', 'ការរៀបចំទម្រង់ Khmer Unicode ជួរឈរ Tab និងស៊ុម។'),
    ),
  },
  { kind: 'mark', when: [['apr', '2']], mark: 'reviewProg' },
  { kind: 'mark', when: [['apr', '3']], mark: 'holiday', quiet: true },
  {
    kind: 'unit', n: '7b', theme: 'office', when: [['apr', '4'], ['may', '2']],
    title: b('Word: Tables, Charts, Review Tools, and Mail Merge', 'Word៖ តារាង គំនូសតាង ឧបករណ៍ពិនិត្យ និង Mail Merge'),
    cols: cols(
      b('Insert tables and charts; use comments and Track Changes; write a CV; use mail merge.',
        'បញ្ចូលតារាង និងគំនូសតាង ប្រើ Comment និង Track Changes សរសេរ CV និងប្រើ Mail Merge។'),
      b('Tables, charts, Track Changes, mail merge.', 'តារាង គំនូសតាង Track Changes និង Mail Merge។'),
    ),
  },
  {
    kind: 'unit', n: '8', theme: 'office', when: [['may', '3'], ['jun', '2']],
    title: b('Excel and Google Sheets', 'Excel និង Google Sheets'),
    cols: cols(
      b('Use formulas and functions; sort, filter, validate, and protect data.',
        'ប្រើរូបមន្ត និងអនុគមន៍ តម្រៀប ច្រោះ ផ្ទៀងផ្ទាត់ និងការពារទិន្នន័យ។'),
      b('SUM, AVERAGE, IF, COUNTIF, VLOOKUP, XLOOKUP, filters.', 'SUM, AVERAGE, IF, COUNTIF, VLOOKUP, XLOOKUP និង Filter។'),
    ),
  },
  {
    kind: 'mark', when: [['jun', '3']], mark: 'review', quiet: true,
    note: b('Prepare for Midterm Test II: all lessons from February to June.',
      'ត្រៀមសម្រាប់ប្រឡងពាក់កណ្ដាលវគ្គលើកទី ២៖ មេរៀនទាំងអស់ពីខែកុម្ភៈ ដល់ខែមិថុនា។'),
  },
  { kind: 'mark', when: [['jun', '4']], mark: 'mid2' },
  {
    kind: 'unit', n: '9a', theme: 'media', when: [['jul', '1']],
    title: b('CapCut: Video Making Theory', 'CapCut៖ ទ្រឹស្ដីផលិតវីដេអូ'),
    cols: cols(
      b('Understand video types; plan a video with a script and storyboard.',
        'យល់ពីប្រភេទវីដេអូ និងរៀបចំផែនការវីដេអូដោយស្គ្រីប និង Storyboard។'),
      b('Story, script, storyboard, camera angles.', 'សាច់រឿង ស្គ្រីប Storyboard និងមុំកាមេរ៉ា។'),
    ),
  },
  {
    kind: 'unit', n: '9b', theme: 'media', when: [['jul', '2–4']],
    title: b('CapCut: Video Design', 'CapCut៖ ការកាត់តវីដេអូ'),
    cols: cols(
      b('Edit videos; add text, music, and effects.', 'កាត់តវីដេអូ បន្ថែមអក្សរ តន្ត្រី និង Effect។'),
      b('Cut, split, transitions, filters, export.', 'Cut, Split, Transition, Filter និងការនាំចេញ។'),
    ),
  },
  {
    kind: 'unit', n: '9c', theme: 'media', when: [['aug', '1–2']],
    title: b('CapCut: Video Project', 'CapCut៖ គម្រោងវីដេអូ'),
    cols: cols(
      b('Create and present a short video.', 'បង្កើត និងបង្ហាញវីដេអូខ្លីមួយ។'),
      b('Planning, editing, exporting, presenting.', 'រៀបចំផែនការ កាត់ត នាំចេញ និងបង្ហាញ។'),
    ),
  },
  {
    kind: 'unit', n: '10', theme: 'safe', when: [['aug', '3'], ['sep', '2']],
    title: b('Cyber Security', 'សន្តិសុខសាយប័រ'),
    cols: cols(
      b('Create strong passwords; protect privacy on social media; recognize scams and fake news.',
        'បង្កើតពាក្យសម្ងាត់រឹងមាំ ការពារឯកជនភាពលើបណ្ដាញសង្គម និងស្គាល់ការបោកប្រាស់ និងព័ត៌មានក្លែងក្លាយ។'),
      b('Two-step verification, phishing, malware, digital footprint.',
        'ការផ្ទៀងផ្ទាត់ពីរជំហាន Phishing មេរោគ (Malware) និងស្លាកស្នាមឌីជីថល។'),
    ),
  },
  {
    kind: 'mark', when: [['sep', '3']], mark: 'review', quiet: true,
    note: b('Prepare for the post-test: all lessons from November.',
      'ត្រៀមសម្រាប់តេស្តក្រោយ៖ មេរៀនទាំងអស់ចាប់ពីខែវិច្ឆិកា។'),
  },
  { kind: 'mark', when: [['sep']], label: b('ICT Post-test', 'តេស្តក្រោយថ្នាក់ព័ត៌មានវិទ្យា') },
];

export default {
  slug: 'ict',
  giant: b('ICT COURSE', 'ថ្នាក់ព័ត៌មានវិទ្យា និងសារគមនាគមន៍'), // the big moving title
  short: b('ICT', 'ព័ត៌មានវិទ្យា'), // menu and small tags
  label: b('ICT', 'ថ្នាក់ព័ត៌មានវិទ្យា និងសារគមនាគមន៍'), // big links and table heads
  name: b('Information and Communications Technology (ICT)', 'ថ្នាក់ព័ត៌មានវិទ្យា និងសារគមនាគមន៍'),
  project: b('ICT Project', 'គម្រោងព័ត៌មានវិទ្យា និងសារគមនាគមន៍'),
  tagline: b(
    'Builds the digital skills to type, design, present, and stay safe online, including writing a CV in Word and Canva.',
    'បង្កើតជំនាញឌីជីថលក្នុងការវាយអក្សរ រចនា ធ្វើបទបង្ហាញ និងរក្សាសុវត្ថិភាពលើអ៊ីនធឺណិត រួមទាំងការសរសេរ CV ក្នុង Word និង Canva។',
  ),
  notes: [
    b('One level', 'មួយកម្រិត'),
    b('Monday–Friday · 70 minutes', 'ចន្ទ–សុក្រ · ៧០ នាទី'),
    b('Starts November 9, 2026', 'ចាប់ផ្ដើម ៩ វិច្ឆិកា ២០២៦'),
    b('PEPY ICT Textbook', 'សៀវភៅព័ត៌មានវិទ្យាផេពភី'),
  ],
  description: b(
    'ICT gives youth the computer skills they need for study and work. By the end of the year, each youth can type in Khmer and English with good speed and accuracy, choose the right Microsoft Office tool for a task, use digital media, and stay safe online. The course covers four themes: computer and internet basics, Microsoft Office, design and video editing (Canva and CapCut), and AI literacy and cyber security.',
    'ព័ត៌មានវិទ្យា និងសារគមនាគមន៍ (ICT) ផ្ដល់ឱ្យយុវជននូវជំនាញកុំព្យូទ័រដែលពួកគេត្រូវការសម្រាប់ការសិក្សា និងការងារ។ នៅចុងឆ្នាំ យុវជនម្នាក់ៗអាចវាយអក្សរខ្មែរ និងអង់គ្លេសបានលឿន និងត្រឹមត្រូវ ជ្រើសរើសកម្មវិធី Microsoft Office ដែលសមស្របសម្រាប់កិច្ចការនីមួយៗ ប្រើប្រាស់ប្រព័ន្ធផ្សព្វផ្សាយឌីជីថល និងរក្សាសុវត្ថិភាពនៅលើអ៊ីនធឺណិត។ វគ្គនេះមាន ៤ ប្រធានបទ៖ មូលដ្ឋានគ្រឹះកុំព្យូទ័រ និងអ៊ីនធឺណិត, Microsoft Office, ការរចនា និងការកាត់តវីដេអូ (Canva និង CapCut), និងចំណេះដឹងអំពី AI និងសន្តិសុខសាយប័រ។',
  ),
  teacher: { name: 'Lao Thomorn', role: b('ICT Teacher', 'គ្រូព័ត៌មានវិទ្យា និងសារគមនាគមន៍') },
  stats: [
    { value: 233.2, decimals: 1, label: b('Class hours in the year', 'ម៉ោងសិក្សាក្នុងមួយឆ្នាំ') },
    { value: 10, label: b('Units', 'មេរៀន') },
    { value: 5, unit: b('× 70 min', '× ៧០ នាទី'), label: b('Sessions a week', 'ដងក្នុងមួយសប្ដាហ៍') },
    { value: 20, label: b('Students per class (max)', 'សិស្សក្នុងមួយថ្នាក់ (អតិបរមា)') },
  ],
  info: [
    { label: b('Teacher', 'គ្រូបង្រៀន'), value: b('Lao Thomorn, ICT Teacher', 'Lao Thomorn គ្រូព័ត៌មានវិទ្យា និងសារគមនាគមន៍') },
    {
      label: b('Dates', 'កាលបរិច្ឆេទ'),
      value: b('November 9, 2026 to September 2027, in 4 quarters', 'ថ្ងៃទី៩ ខែវិច្ឆិកា ឆ្នាំ២០២៦ ដល់ខែកញ្ញា ឆ្នាំ២០២៧ ចែកជា ៤ ត្រីមាស'),
    },
    {
      label: b('Schedule', 'កាលវិភាគ'),
      value: b(
        'Monday–Friday, 5 sessions a week of 70 minutes; 3 classes each afternoon',
        'ថ្ងៃចន្ទ–សុក្រ ៥ ដងក្នុងមួយសប្ដាហ៍ ម្ដង ៧០ នាទី៖ ៣ ថ្នាក់រៀងរាល់រសៀល',
      ),
    },
    {
      label: b('Total hours', 'ម៉ោងសរុប'),
      value: b('233.2 hours of classroom instruction, 10 units', '២៣៣.២ ម៉ោងបង្រៀនក្នុងថ្នាក់ ១០ មេរៀន'),
    },
    { label: b('Class size', 'ចំនួនសិស្ស'), value: b('Maximum 20 students, average 20', 'អតិបរមា ២០ នាក់ ជាមធ្យម ២០ នាក់') },
    {
      label: b('Location', 'ទីកន្លែង'),
      value: b('ICT classroom, PEPY Learning Center, Siem Reap', 'បន្ទប់ព័ត៌មានវិទ្យា មជ្ឈមណ្ឌលបណ្ដុះបណ្ដាលផេពភី ខេត្តសៀមរាប'),
    },
  ],
  outcomes: [
    b(
      'Explain the main parts of a computer and manage files and settings in Windows 10 and 11.',
      'ពន្យល់ពីផ្នែកសំខាន់ៗរបស់កុំព្យូទ័រ ហើយគ្រប់គ្រងឯកសារ និងការកំណត់ក្នុង Windows 10 និង 11។',
    ),
    b(
      'Search the internet safely, send professional emails, and share files on Google Drive.',
      'ស្វែងរកលើអ៊ីនធឺណិតដោយសុវត្ថិភាព ផ្ញើអ៊ីមែលបែបវិជ្ជាជីវៈ និងចែករំលែកឯកសារលើ Google Drive។',
    ),
    b(
      'Use AI tools responsibly, check AI answers for mistakes and bias, and protect personal information.',
      'ប្រើឧបករណ៍ AI ដោយទទួលខុសត្រូវ ពិនិត្យចម្លើយរបស់ AI រកកំហុស និងភាពលម្អៀង ហើយការពារព័ត៌មានផ្ទាល់ខ្លួន។',
    ),
    b(
      'Create documents in Word (English and Khmer), spreadsheets in Excel, and presentations in PowerPoint.',
      'បង្កើតឯកសារក្នុង Word (អង់គ្លេស និងខ្មែរ) តារាងគណនាក្នុង Excel និងបទបង្ហាញក្នុង PowerPoint។',
    ),
    b(
      'Design posters, social media posts, and a CV in Canva, and make a short video in CapCut.',
      'រចនាផូស្ទ័រ ការប្រកាសលើបណ្ដាញសង្គម និង CV ក្នុង Canva ហើយបង្កើតវីដេអូខ្លីក្នុង CapCut។',
    ),
    b(
      'Use strong passwords and two-step verification, and spot scams, phishing, and fake news.',
      'ប្រើពាក្យសម្ងាត់រឹងមាំ និងការផ្ទៀងផ្ទាត់ពីរជំហាន ហើយស្គាល់ការបោកប្រាស់ Phishing និងព័ត៌មានក្លែងក្លាយ។',
    ),
  ],
  themes,
  methods: b(
    'Teachers explain each step in detail so no youth is left behind, even those with no computer background. Methods include typing games and application-based and function-based practice. Youth complete personal and group projects, such as picking a social issue and using ICT skills to address it. A teaching assistant or qualified volunteer may support the class. Youth can borrow PEPY computers to practice at home.',
    'គ្រូពន្យល់គ្រប់ជំហានឱ្យបានលម្អិត ដើម្បីកុំឱ្យយុវជនណាម្នាក់នៅពីក្រោយ សូម្បីតែអ្នកដែលមិនធ្លាប់ប្រើកុំព្យូទ័រ។ វិធីសាស្ត្ររួមមាន ហ្គេមវាយអក្សរ និងការអនុវត្តផ្ដោតលើកម្មវិធី និងមុខងារនីមួយៗ។ យុវជនធ្វើគម្រោងផ្ទាល់ខ្លួន និងជាក្រុម ដូចជាការជ្រើសរើសបញ្ហាសង្គមមួយ ហើយប្រើជំនាញព័ត៌មានវិទ្យា ដើម្បីដោះស្រាយ។ ជំនួយការគ្រូ ឬអ្នកស្ម័គ្រចិត្តដែលមានសមត្ថភាព អាចជួយគាំទ្រក្នុងថ្នាក់។ យុវជនអាចខ្ចីកុំព្យូទ័រផេពភីទៅហាត់នៅផ្ទះ។',
  ),
  extras: [
    {
      title: b('Typing games', 'ហ្គេមវាយអក្សរ'),
      text: b(
        'Youth practice Khmer and English typing with PEPY Typing, in class or at home.',
        'យុវជនហាត់វាយអក្សរខ្មែរ និងអង់គ្លេសជាមួយ PEPY Typing ក្នុងថ្នាក់ ឬនៅផ្ទះ។',
      ),
      link: { href: SITE.typingUrl, label: 'PEPY Typing' },
    },
    {
      title: 'ICT Explorer Outstanding Event',
      text: b(
        'Runs from mid-June to July while classes continue as usual.',
        'ប្រព្រឹត្តទៅចាប់ពីពាក់កណ្ដាលខែមិថុនា ដល់ខែកក្កដា ខណៈថ្នាក់រៀនបន្តដូចធម្មតា។',
      ),
    },
  ],
  materials: [
    b(
      'PEPY ICT Textbook, written and compiled by the PEPY ICT team.',
      'សៀវភៅព័ត៌មានវិទ្យាផេពភី និពន្ធ និងចងក្រងដោយក្រុមព័ត៌មានវិទ្យាផេពភី។',
    ),
    b(
      'Microsoft Office and Google Workspace (Docs, Sheets, Slides, Drive, Gmail).',
      'Microsoft Office និង Google Workspace (Docs, Sheets, Slides, Drive, Gmail)។',
    ),
    'Canva: canva.com',
    'CapCut: capcut.com',
  ],
  assessment: {
    type: 'weighted',
    text: b(
      'Youth take computer-based tests every three months: a pre-test (November), Midterm Test I (January), a progress test (April), Midterm Test II (June), and a post-test (September). Teachers also use surprise quizzes, observation, and verbal feedback.',
      'យុវជនធ្វើតេស្តលើកុំព្យូទ័ររៀងរាល់បីខែម្ដង៖ តេស្តមុន (វិច្ឆិកា) ប្រឡងពាក់កណ្ដាលវគ្គលើកទី ១ (មករា) តេស្តវឌ្ឍនភាព (មេសា) ប្រឡងពាក់កណ្ដាលវគ្គលើកទី ២ (មិថុនា) និងតេស្តក្រោយ (កញ្ញា)។ គ្រូក៏ប្រើសំណួរខ្លីភ្លាមៗ ការសង្កេត និងមតិយោបល់ផ្ទាល់មាត់ផងដែរ។',
    ),
    pass: b(
      'Youth pass the course with an overall score of 50% or higher.',
      'យុវជនជាប់វគ្គនេះ នៅពេលទទួលបានពិន្ទុសរុបចាប់ពី ៥០% ឡើងទៅ។',
    ),
    tests: [
      { mark: 'pre', month: 'nov' },
      { mark: 'mid1', month: 'jan' },
      { mark: 'prog', month: 'apr' },
      { mark: 'mid2', month: 'jun' },
      { mark: 'post', month: 'sep' },
    ],
  },
  outlines: [{ key: 'ict', items: outline }],
};
