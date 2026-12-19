// Course 1: English Proficiency. Source: curriculum section 4.
// Unit titles, grammar, and skills stay in English in both languages,
// because they follow the New Headway textbooks.
import { b } from '../../i18n/ui.js';

const cols = (grammar, skills) => [
  { label: b('Grammar', 'វេយ្យាករណ៍'), text: grammar },
  { label: b('Skills and everyday English', 'ជំនាញ និងភាសាអង់គ្លេសប្រចាំថ្ងៃ'), text: skills },
];
const unit = (month, n, title, grammar, skills, extra = {}) => ({
  kind: 'unit',
  n,
  when: Array.isArray(month) ? month.map((m) => [m]) : [[month]],
  title,
  cols: cols(grammar, skills),
  ...extra,
});
const mark = (month, key) => ({
  kind: 'mark',
  mark: key,
  when: Array.isArray(month) ? month.map((m) => [m]) : [[month]],
});

const beginner = [
  mark('nov', 'pre'),
  unit('nov', 1, 'Hello!', 'am, are, is, my, your', 'Greetings, self-introduction, numbers 1–10'),
  unit('dec', 2, 'Your world', 'Subject pronouns, his, her', 'Countries and nationalities, numbers 11–30'),
  unit('dec', 3, 'All about you', 'am, are, is in questions and negatives', 'Jobs, personal information, role-play'),
  unit('jan', 4, 'Family and friends', "Possessives, 's, has/have", 'Family, the alphabet, phone calls, email addresses'),
  unit('jan', 5, 'The way I live', 'Present Simple (I, you, we, they)', 'Sports, food, prices, numbers 1–100'),
  mark('jan', 'mid1'),
  unit('feb', 6, 'Every day', 'Present Simple (he, she), adverbs of frequency', 'Telling the time, daily routines, days of the week'),
  unit('mar', 7, 'My favorites', 'Question words, object pronouns, this/that', 'Places, a postcard, Can I...?'),
  mark('mar', 'prog'),
  unit('apr', 8, 'Where I live', 'there is/are, prepositions of place', 'Rooms, furniture, giving directions'),
  unit('may', 9, 'Time past', 'was/were, was born', 'Dates, birthdays, famous people'),
  unit('may', 10, 'We had a great time!', 'Past Simple', 'Weekends, holidays, sightseeing'),
  unit('jun', 11, 'I can do that!', "can/can't", 'Abilities, the internet, asking for help'),
  mark('jun', 'mid2'),
  unit('jun', 12, 'Please and thank you', 'would like, some/any', 'Shopping, ordering food, signs'),
  unit('jul', 13, 'Here and now', 'Present Continuous', 'Clothes, colors, feelings, health'),
  unit('jul', 14, "It's time to go!", 'Future plans with Present Continuous', 'Transport, life events, a mini-autobiography'),
  unit('aug', 15, 'You and me', 'Verb to be, possessives', 'Personal blog, family'),
  unit('aug', 16, 'A good job!', 'Present Simple (he, she)', 'Jobs and work activities'),
  unit('sep', 17, 'Work hard, play hard!', 'Present Simple, adverbs of frequency', 'Free time, application forms'),
  unit('sep', 18, 'Somewhere to live', 'there is/are, this/that/these/those', 'Homes, linking words'),
  unit('sep', 19, 'Super me!', "can/can't, could, was born", 'Talents, formal emails, job applications'),
  unit('sep', 20, "Life's up and down", 'Past Simple', 'Feelings, short biographies'),
  mark(['aug', 'sep'], 'contest'),
  mark('sep', 'post'),
];

// The curriculum lists units 14–20 as "July–September (months to confirm)".
const late = { when: [['jul'], ['sep']], confirm: true };

const elementary = [
  mark('nov', 'pre'),
  unit('nov', 1, 'You and me', 'Verb to be, possessives', 'Personal blog, family'),
  unit('dec', 2, 'A good job!', 'Present Simple (he, she)', 'Jobs and work activities'),
  unit('dec', 3, 'Work hard, play hard!', 'Present Simple, adverbs of frequency', 'Free time, application forms'),
  unit('jan', 4, 'Somewhere to live', 'there is/are, this/that/these/those', 'Homes, linking words'),
  unit('jan', 5, 'Super me!', "can/can't, could, was born", 'Talents, formal emails, job applications'),
  unit('jan', 6, "Life's up and down", 'Past Simple', 'Feelings, short biographies'),
  mark(['jan', 'feb'], 'mid1'),
  unit('mar', 7, 'Dates to remember', 'Past Simple, time expressions', 'Describing past events'),
  unit('mar', 8, 'Eat in or out?', 'Countable and uncountable nouns', 'Food, quantities'),
  mark('mar', 'prog'),
  unit('apr', 9, 'City living', 'Comparatives and superlatives, have got', 'Comparing cities'),
  unit('apr', 10, 'Where on earth are you?', 'Prepositions of place', 'Describing people and places'),
  unit('may', 11, 'Going far', 'going to, infinitive of purpose', 'Travel, weather'),
  unit('may', 12, 'Never ever', 'Present Perfect with ever, never, yet, just', 'Life experiences'),
  unit('jun', 13, 'Getting to know you', 'Review of present, past, and future tenses', 'Asking questions, confused words'),
  mark('jun', 'mid2'),
  unit('jul', 14, 'Whatever makes you happy!', 'Present Simple and Continuous', 'Routines and activities now', late),
  unit('jul', 15, "What's in the news?", 'Past Simple and Continuous', 'Telling stories', late),
  unit('jul', 16, 'Eat, drink, and be merry', 'Quantity words, articles', 'Food, shopping', late),
  unit('jul', 17, 'Looking forward', 'Verb patterns, future forms', 'Hopes and plans', late),
  unit('jul', 18, 'The way I see it', 'What ... like?, comparisons', 'Describing and comparing', late),
  unit('jul', 19, 'Living history', 'Present Perfect with for and since', 'Life experiences', late),
  unit('jul', 20, 'Girls and boys', 'have to, should, must', 'Rules and advice', late),
  mark(['aug', 'sep'], 'contest'),
  mark('sep', 'post'),
];

export default {
  slug: 'english',
  giant: b('ENGLISH COURSE', 'ថ្នាក់ជំនាញភាសាអង់គ្លេស'), // the big moving title
  short: b('English', 'ភាសាអង់គ្លេស'), // menu and small tags
  label: b('English', 'ថ្នាក់ជំនាញភាសាអង់គ្លេស'), // big links and table heads
  name: b('English Proficiency', 'ថ្នាក់ជំនាញភាសាអង់គ្លេស'),
  project: b('English Learning Project (ELP)', 'គម្រោងភាសាអង់គ្លេស'),
  tagline: b(
    'Builds the language youth need for work, study, and travel, from greetings to writing formal emails and job applications.',
    'បង្កើតមូលដ្ឋានភាសាដែលយុវជនត្រូវការសម្រាប់ការងារ ការសិក្សា និងការធ្វើដំណើរ ចាប់ពីការស្វាគមន៍ រហូតដល់ការសរសេរអ៊ីមែលផ្លូវការ និងពាក្យសុំការងារ។',
  ),
  notes: [
    b('Beginner · Elementary', 'កម្រិតចាប់ផ្ដើម · កម្រិតបឋម'),
    b('Monday–Friday · 70 minutes', 'ចន្ទ–សុក្រ · ៧០ នាទី'),
    b('Starts November 17, 2026', 'ចាប់ផ្ដើម ១៧ វិច្ឆិកា ២០២៦'),
    'New Headway (Oxford)',
  ],
  description: b(
    'English Proficiency helps youth communicate with confidence in English, a key language for local, regional, and global business and for work with international visitors. Youth learn at their own level, supported by teachers and assistants. By the end of the year, each youth can speak, read, and write English from a basic level up to a fluent conversational level.',
    'កម្មវិធីជំនាញភាសាអង់គ្លេស (English Proficiency) ជួយឱ្យយុវជនប្រាស្រ័យទាក់ទងជាភាសាអង់គ្លេសដោយទំនុកចិត្ត ដែលជាភាសាសំខាន់សម្រាប់អាជីវកម្មក្នុងស្រុក ក្នុងតំបន់ និងសកលលោក ព្រមទាំងសម្រាប់ការងារជាមួយភ្ញៀវអន្តរជាតិ។ យុវជនរៀនតាមកម្រិតរបស់ខ្លួន ដោយមានការគាំទ្រពីគ្រូ និងជំនួយការគ្រូ។ នៅចុងឆ្នាំ យុវជនម្នាក់ៗអាចនិយាយ អាន និងសរសេរភាសាអង់គ្លេសបាន ចាប់ពីកម្រិតមូលដ្ឋាន រហូតដល់កម្រិតសន្ទនាបានយ៉ាងស្ទាត់។',
  ),
  teacher: { name: 'Sokvoeun Choeng', role: b('English Learning Project Officer', 'មន្ត្រីគម្រោងភាសាអង់គ្លេស') },
  stats: [
    { value: 242, label: b('Class hours in the year', 'ម៉ោងសិក្សាក្នុងមួយឆ្នាំ') },
    { value: 20, label: b('Units per level', 'មេរៀនក្នុងមួយកម្រិត') },
    { value: 70, unit: b('min', 'នាទី'), label: b('Each lesson, Monday–Friday', 'មេរៀននីមួយៗ ចន្ទ–សុក្រ') },
    { value: 20, label: b('Youth per class (max)', 'យុវជនក្នុងមួយថ្នាក់ (អតិបរមា)') },
  ],
  info: [
    { label: b('Teacher', 'គ្រូបង្រៀន'), value: b('Sokvoeun Choeng, English Learning Project Officer', 'Sokvoeun Choeng មន្ត្រីគម្រោងភាសាអង់គ្លេស') },
    {
      label: b('Levels', 'កម្រិត'),
      value: b(
        'Beginner and Elementary; youth are placed by current level',
        'កម្រិតចាប់ផ្ដើម (Beginner) និងកម្រិតបឋម (Elementary)៖ យុវជនត្រូវបានចាត់ថ្នាក់តាមកម្រិតបច្ចុប្បន្ន',
      ),
    },
    {
      label: b('Dates', 'កាលបរិច្ឆេទ'),
      value: b('November 17, 2026 to September 2027, in 4 quarters', 'ថ្ងៃទី១៧ ខែវិច្ឆិកា ឆ្នាំ២០២៦ ដល់ខែកញ្ញា ឆ្នាំ២០២៧ ចែកជា ៤ ត្រីមាស'),
    },
    {
      label: b('Schedule', 'កាលវិភាគ'),
      value: b('Monday–Friday, 70-minute lessons; 3 classes each afternoon', 'ថ្ងៃចន្ទ–សុក្រ មេរៀន ៧០ នាទី៖ ៣ ថ្នាក់រៀងរាល់រសៀល'),
    },
    {
      label: b('Total hours', 'ម៉ោងសរុប'),
      value: b('242 hours of classroom instruction, 20 units per level', '២៤២ ម៉ោងបង្រៀនក្នុងថ្នាក់ ២០ មេរៀនក្នុងមួយកម្រិត'),
    },
    { label: b('Class size', 'ចំនួនសិស្ស'), value: b('Maximum 20 youth', 'អតិបរមា ២០ នាក់') },
  ],
  outcomes: [
    b(
      'Introduce themselves and others and exchange personal and family information.',
      'ណែនាំខ្លួន និងអ្នកដទៃ ហើយផ្លាស់ប្ដូរព័ត៌មានផ្ទាល់ខ្លួន និងគ្រួសារ។',
    ),
    b(
      'Describe daily routines, homes, places, and past events using the correct tenses.',
      'រៀបរាប់ពីទម្លាប់ប្រចាំថ្ងៃ ផ្ទះ ទីកន្លែង និងព្រឹត្តិការណ៍កន្លងមក ដោយប្រើកាល (tense) ឱ្យបានត្រឹមត្រូវ។',
    ),
    b(
      'Make requests, offers, and plans in everyday situations such as shopping, travel, and restaurants.',
      'ស្នើសុំ ផ្ដល់ជូន និងរៀបចំផែនការ ក្នុងស្ថានភាពប្រចាំថ្ងៃ ដូចជាការទិញទំនិញ ការធ្វើដំណើរ និងភោជនីយដ្ឋាន។',
    ),
    b(
      'Read short texts and write blogs, postcards, biographies, formal emails, and job applications.',
      'អានអត្ថបទខ្លីៗ ហើយសរសេរប្លក់ កាតប៉ុស្តាល់ ជីវប្រវត្តិ អ៊ីមែលផ្លូវការ និងពាក្យសុំការងារ។',
    ),
    b(
      'Improve all five skills: speaking, listening, reading, writing, and grammar.',
      'ពង្រឹងជំនាញទាំងប្រាំ៖ និយាយ ស្ដាប់ អាន សរសេរ និងវេយ្យាករណ៍។',
    ),
  ],
  methods: b(
    'Classes are taught only in English. Teachers use voice, gesture, drama, real objects, visual aids, songs, videos, and games, and repeat key language to build confidence. Youth set their own class rules on the first day, borrow Oxford Reading Tree and Bookworms books to read at home, and complete projects such as self-introductions and learning about world cultures.',
    'ថ្នាក់រៀនបង្រៀនជាភាសាអង់គ្លេសទាំងស្រុង។ គ្រូប្រើសំឡេង កាយវិការ ការសម្ដែង វត្ថុពិត រូបភាព ចម្រៀង វីដេអូ និងហ្គេម ហើយនិយាយឡើងវិញនូវពាក្យសំខាន់ៗ ដើម្បីបង្កើនទំនុកចិត្ត។ យុវជនបង្កើតវិន័យថ្នាក់ដោយខ្លួនឯងនៅថ្ងៃដំបូង ខ្ចីសៀវភៅ Oxford Reading Tree និង Bookworms ទៅអាននៅផ្ទះ ហើយធ្វើគម្រោងដូចជា ការណែនាំខ្លួន និងការស្វែងយល់ពីវប្បធម៌ពិភពលោក។',
  ),
  extras: [
    {
      title: b('English Learning Club', 'ក្លិបសិក្សាភាសាអង់គ្លេស'),
      text: b(
        'Three times a week, 1:00–5:00 p.m., in 3 groups of 1 hour and 20 minutes. Youth practice real-life conversation, research, reading, and observation.',
        'បីដងក្នុងមួយសប្ដាហ៍ ម៉ោង ១:០០–៥:០០ រសៀល ចែកជា ៣ ក្រុម ក្រុមនីមួយៗ ១ ម៉ោង ២០ នាទី។ យុវជនហាត់សន្ទនាក្នុងជីវិតពិត ស្រាវជ្រាវ អាន និងសង្កេត។',
      ),
    },
    {
      title: b('English Public Speaking Contest', 'ការប្រកួតនិយាយភាសាអង់គ្លេសជាសាធារណៈ'),
      text: b(
        'Three rounds over three months. Round I shortlists 60 youth to 20, Round II shortlists 20 to 10, and Round III picks the top 5. The top 5 receive certificates and medals, and first place receives a trophy.',
        'បីជុំ ក្នុងរយៈពេលបីខែ។ ជុំទី ១ ជ្រើសរើសពីយុវជន ៦០ នាក់ មក ២០ នាក់ ជុំទី ២ ពី ២០ នាក់ មក ១០ នាក់ ហើយជុំទី ៣ ជ្រើសរើសយក ៥ នាក់ល្អបំផុត។ អ្នកទាំង ៥ ទទួលបានវិញ្ញាបនបត្រ និងមេដាយ ហើយជ័យលាភីលេខ ១ ទទួលបានពាន។',
      ),
    },
    {
      title: b('Special guest instructors', 'គ្រូភ្ញៀវពិសេស'),
      text: b(
        'Each year, teachers from Donabate Portrane Educate Together National School (DPETNS) in Ireland teach with PEPY for three weeks.',
        'ជារៀងរាល់ឆ្នាំ គ្រូមកពីសាលា Donabate Portrane Educate Together National School (DPETNS) ប្រទេសអៀរឡង់ មកបង្រៀនជាមួយផេពភីរយៈពេលបីសប្ដាហ៍។',
      ),
    },
  ],
  materials: [
    'Soars, J. and Soars, L. (2013). New Headway Beginner, 4th ed. Oxford University Press.',
    'Soars, J. (2011). New Headway Elementary, 4th ed. Oxford University Press.',
    b('English for Cambodia, Ministry of Education, Youth and Sport.', 'English for Cambodia ក្រសួងអប់រំ យុវជន និងកីឡា។'),
    b(
      'Games, exercises, videos, tongue twisters, and commonly used words.',
      'ហ្គេម លំហាត់ វីដេអូ ពាក្យបង្វិលអណ្ដាត (tongue twisters) និងពាក្យប្រើញឹកញាប់។',
    ),
  ],
  assessment: {
    type: 'weighted',
    text: b(
      'Youth take a pre-test (November), a progress test (March), two midterm tests (January and June), and a post-test (September). Tests cover grammar, reading, writing, listening, and speaking. Teachers also use surprise quizzes, observation, and verbal feedback.',
      'យុវជនធ្វើតេស្តមុន (វិច្ឆិកា) តេស្តវឌ្ឍនភាព (មីនា) ប្រឡងពាក់កណ្ដាលវគ្គពីរដង (មករា និងមិថុនា) និងតេស្តក្រោយ (កញ្ញា)។ តេស្តគ្របដណ្ដប់លើវេយ្យាករណ៍ ការអាន ការសរសេរ ការស្ដាប់ និងការនិយាយ។ គ្រូក៏ប្រើសំណួរខ្លីភ្លាមៗ ការសង្កេត និងមតិយោបល់ផ្ទាល់មាត់ផងដែរ។',
    ),
    tests: [
      { mark: 'pre', month: 'nov' },
      { mark: 'mid1', month: 'jan' },
      { mark: 'prog', month: 'mar' },
      { mark: 'mid2', month: 'jun' },
      { mark: 'post', month: 'sep' },
    ],
  },
  outlineNote: b(
    'Unit titles, grammar, and skills follow the New Headway textbooks and stay in English.',
    'ចំណងជើងមេរៀន វេយ្យាករណ៍ និងជំនាញ រក្សាជាភាសាអង់គ្លេស តាមសៀវភៅ New Headway។',
  ),
  outlines: [
    { key: 'beginner', label: b('Beginner level', 'កម្រិតចាប់ផ្ដើម (Beginner)'), items: beginner },
    { key: 'elementary', label: b('Elementary level', 'កម្រិតបឋម (Elementary)'), items: elementary },
  ],
};
