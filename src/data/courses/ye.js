// Course 3: Youth Empowerment (YE). Source: curriculum section 6.
import { b } from '../../i18n/ui.js';

const cols = (objectives, content) => [
  { label: b('Learning objectives', 'គោលបំណងនៃការរៀន'), text: objectives },
  { label: b('Key content', 'ខ្លឹមសារសំខាន់'), text: content },
];
const lesson = (n, when, title, objectives, content, extra = {}) => ({
  kind: 'unit',
  n: String(n),
  when,
  title,
  cols: cols(objectives, content),
  ...extra,
});
const group = (title) => ({ kind: 'group', title });

// Lessons 7 and 14 are not written yet in the curriculum.
const pending = b('Objectives to be written.', 'គោលបំណងមិនទាន់បានសរសេរ។');

const outline = [
  group(b('Theme 1: Self-exploration and Identification', 'ប្រធានបទទី ១៖ ការស្វែងយល់ និងស្គាល់ខ្លួនឯង')),
  lesson(1, [['nov', '3']],
    b('Introduction to YE and Public Speaking as a Leader', 'សេចក្ដីផ្ដើមអំពីថ្នាក់កសាងសមត្ថភាពយុវជន និងការនិយាយជាសាធារណៈក្នុងនាមជាអ្នកដឹកនាំ'),
    b('Review the syllabus; speak from the inner self; build confidence speaking to groups.',
      'ពិនិត្យកម្មវិធីសិក្សា និយាយចេញពីចិត្ត និងបង្កើនទំនុកចិត្តក្នុងការនិយាយទៅកាន់ក្រុម។'),
    b('Class rules, syllabus, fun activities.', 'វិន័យថ្នាក់ កម្មវិធីសិក្សា និងសកម្មភាពកម្សាន្ត។')),
  lesson(2, [['nov', '3']],
    b('Self-Evaluation Questionnaire and Self-efficacy', 'កម្រងសំណួរវាយតម្លៃខ្លួនឯង និងជំនឿលើសមត្ថភាពខ្លួន (Self-efficacy)'),
    b('Complete a self-evaluation; explore interests and dreams; identify strengths.',
      'បំពេញការវាយតម្លៃខ្លួនឯង ស្វែងយល់ពីចំណាប់អារម្មណ៍ និងក្ដីស្រមៃ ហើយស្គាល់ចំណុចខ្លាំង។'),
    b('Self-efficacy, self-direction, self-awareness.', 'ជំនឿលើសមត្ថភាពខ្លួន ការដឹកនាំខ្លួនឯង និងការស្គាល់ខ្លួនឯង។')),
  lesson(3, [['nov', '4']],
    b('Get to Know Your Team', 'ស្គាល់ក្រុមរបស់អ្នក'),
    b('Form teams for a 3-month group research challenge; learn 5 common team challenges; understand motivation with DISC.',
      'បង្កើតក្រុមសម្រាប់ការប្រកួតស្រាវជ្រាវជាក្រុមរយៈពេល ៣ ខែ រៀនពីបញ្ហាប្រឈម ៥ ដែលក្រុមជួបញឹកញាប់ និងយល់ពីការលើកទឹកចិត្តតាម DISC។'),
    b('Team building, energizers, reflection.', 'កសាងក្រុម សកម្មភាពបង្កើនថាមពល និងការឆ្លុះបញ្ចាំង។')),
  lesson(4, [['dec', '1–2']],
    b('Goal Setting', 'ការកំណត់គោលដៅ'),
    b('Set 3 short-term SMART goals; plan the steps; draw a River of Life map.',
      'កំណត់គោលដៅ SMART រយៈពេលខ្លីចំនួន ៣ រៀបចំជំហាន និងគូរផែនទី River of Life។'),
    b('SMART goals, River of Life.', 'គោលដៅ SMART និង River of Life។')),
  lesson(5, [['dec', '3–4']],
    b('Effective Communication Skills', 'ជំនាញប្រាស្រ័យទាក់ទងប្រកបដោយប្រសិទ្ធភាព'),
    b('Share tips for clear communication; overcome barriers; be an active listener.',
      'ចែករំលែកគន្លឹះប្រាស្រ័យទាក់ទងឱ្យច្បាស់ ជម្នះឧបសគ្គ និងធ្វើជាអ្នកស្ដាប់ដ៏សកម្ម។'),
    b('Communication styles (DISC), noise, presentation.', 'របៀបប្រាស្រ័យទាក់ទង (DISC) ការរំខាន (noise) និងបទបង្ហាញ។')),
  lesson(6, [['jan', '1–2']],
    'Insight Color',
    b('Understand personality types and use colors to represent them.',
      'យល់ពីប្រភេទបុគ្គលិកលក្ខណៈ និងប្រើពណ៌តំណាងឱ្យប្រភេទនីមួយៗ។'),
    b('Personality assessment, team building.', 'ការវាយតម្លៃបុគ្គលិកលក្ខណៈ និងកសាងក្រុម។')),

  group(b('Theme 2: Self-confidence and Leadership Enhancement', 'ប្រធានបទទី ២៖ ការពង្រឹងទំនុកចិត្ត និងភាពជាអ្នកដឹកនាំ')),
  lesson(7, [['jan', '3–4']],
    b('Mindfulness Leadership', 'ភាពជាអ្នកដឹកនាំប្រកបដោយសតិ (Mindfulness Leadership)'),
    pending, null, { confirm: true }),
  lesson(8, [['feb', '1–2']],
    b('Debate Contest', 'ការប្រកួតជជែកដេញដោល'),
    b('Learn the traits of a good debater; build confidence; practice debating.',
      'រៀនពីលក្ខណៈរបស់អ្នកជជែកដេញដោលដ៏ល្អ បង្កើនទំនុកចិត្ត និងហាត់ជជែកដេញដោល។'),
    b('Public speaking tips, icebreaker.', 'គន្លឹះនិយាយជាសាធារណៈ និងល្បែងបំបែកភាពអៀនខ្មាស។')),

  group(b('Theme 3: Youth Job Readiness', 'ប្រធានបទទី ៣៖ ការត្រៀមខ្លួនរបស់យុវជនសម្រាប់ការងារ')),
  lesson(9, [['apr', '3']],
    b('CV and Cover Letter Writing', 'ការសរសេរ CV និងលិខិតសុំការងារ'),
    b('Learn a professional CV and cover letter format; write and peer-edit.',
      'រៀនទម្រង់ CV និងលិខិតសុំការងារបែបវិជ្ជាជីវៈ សរសេរ និងកែឱ្យគ្នាទៅវិញទៅមក។'),
    b('CV and cover letter format.', 'ទម្រង់ CV និងលិខិតសុំការងារ។')),
  lesson(10, [['apr', '3']],
    b('Interview Tips', 'គន្លឹះសម្ភាសន៍'),
    b('Discuss common interview questions; stay poised.', 'ពិភាក្សាសំណួរសម្ភាសន៍ដែលជួបញឹកញាប់ និងរក្សាភាពនឹងន។'),
    b('Interview tips, research, discussion.', 'គន្លឹះសម្ភាសន៍ ការស្រាវជ្រាវ និងការពិភាក្សា។')),
  lesson(11, [['jun', '1–2']],
    b('Achievement Motivation', 'ការលើកទឹកចិត្តដើម្បីសម្រេចជោគជ័យ'),
    b('Persist through obstacles; solve problems; model activation, persistence, and intensity.',
      'តស៊ូឆ្លងកាត់ឧបសគ្គ ដោះស្រាយបញ្ហា និងអនុវត្តការចាប់ផ្ដើម ការតស៊ូ និងការខិតខំ។'),
    b('Motivation and its 3 components.', 'ការលើកទឹកចិត្ត និងធាតុផ្សំទាំង ៣។')),
  lesson(12, [['jun', '3–4']],
    'The Decider Skills',
    b('Learn skills to manage negative emotions; improve mental health.',
      'រៀនជំនាញគ្រប់គ្រងអារម្មណ៍អវិជ្ជមាន និងលើកកម្ពស់សុខភាពផ្លូវចិត្ត។'),
    b('Stop, Name the Emotion, Opposite Action, and more.', 'Stop, Name the Emotion, Opposite Action និងជំនាញផ្សេងទៀត។')),
  lesson(13, [['jul', '1']],
    b('Mock Interview', 'សម្ភាសន៍សាកល្បង'),
    b('Practice interviews and receive feedback.', 'ហាត់សម្ភាសន៍ និងទទួលមតិកែលម្អ។'),
    b('Mock interviews, feedback.', 'សម្ភាសន៍សាកល្បង និងមតិកែលម្អ។')),
  lesson(14, [['aug', '1–2']],
    b('Emotional Intelligence as a Leader', 'បញ្ញាអារម្មណ៍ក្នុងនាមជាអ្នកដឹកនាំ'),
    pending, null, { confirm: true }),
  lesson(15, [['aug', '3–4']],
    b('Group and Individual Conflict Management', 'ការគ្រប់គ្រងជម្លោះជាក្រុម និងបុគ្គល'),
    b('Think critically; use the 6 Steps and 5 strategies for conflict resolution.',
      'គិតបែបស៊ីជម្រៅ និងប្រើ ៦ ជំហាន និង ៥ យុទ្ធសាស្ត្រដោះស្រាយជម្លោះ។'),
    b('Role play, energizer.', 'ការសម្ដែងតួ និងសកម្មភាពបង្កើនថាមពល។')),
  lesson(16, [['sep', '1–4']],
    b('Lesson Review and Reflection', 'រំលឹកមេរៀន និងការឆ្លុះបញ្ចាំង'),
    b('Review the year; check goal progress; plan next steps.',
      'រំលឹកពេញមួយឆ្នាំ ពិនិត្យវឌ្ឍនភាពគោលដៅ និងរៀបចំជំហានបន្ទាប់។'),
    b('Recap, River of Life update, action plan, celebration.',
      'សង្ខេបមេរៀន កែសម្រួល River of Life ផែនការសកម្មភាព និងការអបអរ។')),
  { kind: 'mark', when: [['sep', '4']], mark: 'rubricFinal' },
];

export default {
  slug: 'ye',
  giant: b('YOUTH EMPOWERMENT', 'ថ្នាក់កសាងសមត្ថភាពយុវជន'), // the big moving title
  short: b('YE', 'សមត្ថភាពយុវជន'), // menu and small tags
  label: b('Youth Empowerment', 'ថ្នាក់កសាងសមត្ថភាពយុវជន'), // big links and table heads
  name: b('Youth Empowerment (YE)', 'ថ្នាក់កសាងសមត្ថភាពយុវជន'),
  project: b('Youth Empowerment Project', 'គម្រោងកសាងសមត្ថភាពយុវជន'),
  tagline: b(
    'Builds confidence, teamwork, goal setting, and job readiness, including CV writing, interview practice, and Career Connect visits.',
    'បង្កើតទំនុកចិត្ត ការធ្វើការជាក្រុម ការកំណត់គោលដៅ និងការត្រៀមខ្លួនសម្រាប់ការងារ រួមទាំងការសរសេរ CV ការហាត់សម្ភាសន៍ និងការចុះទស្សនកិច្ច Career Connect។',
  ),
  notes: [
    b('2 groups by skill level', '២ ក្រុម តាមកម្រិតជំនាញ'),
    b('One 3-hour lesson a week', 'មេរៀន ៣ ម៉ោង ក្នុងមួយសប្ដាហ៍'),
    b('Starts November 10, 2026', 'ចាប់ផ្ដើម ១០ វិច្ឆិកា ២០២៦'),
    b('PEPY YE lesson plan', 'ផែនការបង្រៀនថ្នាក់កសាងសមត្ថភាពយុវជន'),
  ],
  description: b(
    'Youth Empowerment builds the soft skills youth need for life and work: confidence, communication, teamwork, and clear short-term and long-term goals. Classroom lessons are joined by practical activities such as Career Connect visits, where youth meet professionals in hotels, businesses, and NGOs. Youth also take part in physical activities such as dancing and cycling.',
    'កម្មវិធីពង្រឹងសមត្ថភាពយុវជន (Youth Empowerment) បណ្ដុះជំនាញទន់ដែលយុវជនត្រូវការសម្រាប់ជីវិត និងការងារ ដូចជា ទំនុកចិត្តលើខ្លួនឯង ការប្រាស្រ័យទាក់ទង ការធ្វើការជាក្រុម និងការកំណត់គោលដៅរយៈពេលខ្លី និងរយៈពេលវែងឱ្យបានច្បាស់លាស់។ ក្រៅពីមេរៀនក្នុងថ្នាក់ យុវជនក៏បានចូលរួមសកម្មភាពអនុវត្តជាក់ស្ដែងផងដែរ ដូចជាការចុះទស្សនកិច្ច Career Connect ដែលយុវជនបានជួបជាមួយអ្នកជំនាញនៅតាមសណ្ឋាគារ អាជីវកម្ម និងអង្គការក្រៅរដ្ឋាភិបាល។ លើសពីនេះ យុវជនក៏ចូលរួមសកម្មភាពកាយសម្បទា ដូចជាការរាំ និងការជិះកង់ផងដែរ។',
  ),
  teacher: { name: 'BY Dena', role: b('Youth Empowerment Project Officer', 'មន្ត្រីគម្រោងកសាងសមត្ថភាពយុវជន') },
  stats: [
    { value: 230, label: b('Class hours in the year', 'ម៉ោងសិក្សាក្នុងមួយឆ្នាំ') },
    { value: 16, label: b('Lessons', 'មេរៀន') },
    { value: 3, unit: b('hours', 'ម៉ោង'), label: b('Each weekly lesson', 'មេរៀនប្រចាំសប្ដាហ៍នីមួយៗ') },
    { value: 30, label: b('Students per class (max)', 'សិស្សក្នុងមួយថ្នាក់ (អតិបរមា)') },
  ],
  info: [
    {
      label: b('Teacher', 'គ្រូបង្រៀន'),
      value: b('BY Dena, Youth Empowerment Project Officer', 'BY Dena មន្ត្រីគម្រោងកសាងសមត្ថភាពយុវជន'),
    },
    {
      label: b('Dates', 'កាលបរិច្ឆេទ'),
      value: b(
        'November 10, 2026 to September 30, 2027 (11 months)',
        'ថ្ងៃទី១០ ខែវិច្ឆិកា ឆ្នាំ២០២៦ ដល់ថ្ងៃទី៣០ ខែកញ្ញា ឆ្នាំ២០២៧ (១១ ខែ)',
      ),
    },
    {
      label: b('Schedule', 'កាលវិភាគ'),
      value: b(
        'One 3-hour lesson a week; more classes can be added on request',
        'មេរៀន ៣ ម៉ោង មួយដងក្នុងមួយសប្ដាហ៍៖ អាចបន្ថែមថ្នាក់តាមការស្នើសុំ',
      ),
    },
    {
      label: b('Groups', 'ក្រុម'),
      value: b(
        '2 groups by skill level; each group attends 4 classes a month',
        '២ ក្រុម តាមកម្រិតជំនាញ៖ ក្រុមនីមួយៗរៀន ៤ ដងក្នុងមួយខែ',
      ),
    },
    { label: b('Class size', 'ចំនួនសិស្ស'), value: b('Maximum 30 students', 'អតិបរមា ៣០ នាក់') },
    {
      label: b('Location', 'ទីកន្លែង'),
      value: b(
        'Youth Empowerment Classroom, PEPY Learning Center',
        'បន្ទប់រៀនកសាងសមត្ថភាពយុវជន មជ្ឈមណ្ឌលបណ្ដុះបណ្ដាលផេពភី',
      ),
    },
  ],
  outcomes: [
    b(
      'Identify their strengths, interests, and personality type.',
      'ស្គាល់ចំណុចខ្លាំង ចំណាប់អារម្មណ៍ និងប្រភេទបុគ្គលិកលក្ខណៈរបស់ខ្លួន។',
    ),
    b('Set SMART goals and plan the steps to reach them.', 'កំណត់គោលដៅ SMART និងរៀបចំជំហានដើម្បីសម្រេចគោលដៅនោះ។'),
    b(
      'Communicate clearly, listen actively, and speak in front of groups.',
      'ប្រាស្រ័យទាក់ទងឱ្យបានច្បាស់លាស់ ស្ដាប់ដោយយកចិត្តទុកដាក់ និងនិយាយនៅមុខក្រុម។',
    ),
    b('Lead and work in a team, and manage conflict.', 'ដឹកនាំ និងធ្វើការជាក្រុម ហើយចេះដោះស្រាយជម្លោះ។'),
    b(
      'Manage negative emotions using The Decider Skills.',
      'គ្រប់គ្រងអារម្មណ៍អវិជ្ជមាន ដោយប្រើ The Decider Skills។',
    ),
    b(
      'Write a CV and cover letter, and handle a job interview.',
      'សរសេរ CV និងលិខិតសុំការងារ ហើយចេះឆ្លើយសម្ភាសន៍ការងារ។',
    ),
  ],
  courseThemes: [
    {
      title: b('Self-exploration and Identification', 'ការស្វែងយល់ និងស្គាល់ខ្លួនឯង'),
      when: b('November–January', 'វិច្ឆិកា–មករា'),
    },
    {
      title: b('Self-confidence and Leadership Enhancement', 'ការពង្រឹងទំនុកចិត្ត និងភាពជាអ្នកដឹកនាំ'),
      when: b('January–February', 'មករា–កុម្ភៈ'),
    },
    {
      title: b('Youth Job Readiness', 'ការត្រៀមខ្លួនរបស់យុវជនសម្រាប់ការងារ'),
      when: b('April–September', 'មេសា–កញ្ញា'),
    },
  ],
  methods: b(
    'Lessons use slide presentations, team building, icebreakers, storytelling, inspirational videos, and individual and group projects. Youth do research as homework, and the teacher presents the theory in class. Guest speakers, such as former scholarship students, government officials, and employers, share their experiences at Youth Leadership Talks and Youth Panelist Discussions.',
    'មេរៀនប្រើបទបង្ហាញស្លាយ សកម្មភាពកសាងក្រុម ល្បែងបំបែកភាពអៀនខ្មាស ការនិទានរឿង វីដេអូលើកទឹកចិត្ត និងគម្រោងផ្ទាល់ខ្លួន និងជាក្រុម។ យុវជនធ្វើការស្រាវជ្រាវជាកិច្ចការផ្ទះ ហើយគ្រូបង្ហាញទ្រឹស្ដីនៅក្នុងថ្នាក់។ វាគ្មិនកិត្តិយស ដូចជាអតីតនិស្សិតអាហារូបករណ៍ មន្ត្រីរាជការ និងនិយោជក ចែករំលែកបទពិសោធរបស់ពួកគេក្នុងកម្មវិធី Youth Leadership Talks និង Youth Panelist Discussions។',
  ),
  extras: [],
  materials: [
    'Rouillard, L. (2003). Goals and Goal Setting. Oklahoma: Axzo Press.',
    'Nonviolent Communication: cnvc.org',
    'The Decider Skills: thedecider.org.uk',
    b('PEPY YE lesson plan and online resources.', 'ផែនការបង្រៀនថ្នាក់កសាងសមត្ថភាពយុវជន របស់ផេពភី និងធនធានអនឡាញ។'),
  ],
  assessment: {
    type: 'rubric',
    text: b(
      'Youth complete homework and group assignments throughout the year. Three teachers or facilitators assess each youth with a Rubric Evaluation of 10 criteria, 3 times a year: at the beginning, middle, and end of the year.',
      'យុវជនធ្វើកិច្ចការផ្ទះ និងកិច្ចការជាក្រុមពេញមួយឆ្នាំ។ គ្រូ ឬអ្នកសម្របសម្រួលបីនាក់ វាយតម្លៃយុវជនម្នាក់ៗ តាមតារាងវាយតម្លៃ (Rubric Evaluation) ដែលមាន ១០ លក្ខណៈវិនិច្ឆ័យ ៣ ដងក្នុងមួយឆ្នាំ៖ នៅដើមឆ្នាំ ពាក់កណ្ដាលឆ្នាំ និងចុងឆ្នាំ។',
    ),
    rubric: [
      { value: 3, label: b('Teachers or facilitators assess each youth', 'គ្រូ ឬអ្នកសម្របសម្រួល វាយតម្លៃយុវជនម្នាក់ៗ') },
      { value: 10, label: b('Criteria in the Rubric Evaluation', 'លក្ខណៈវិនិច្ឆ័យក្នុងតារាងវាយតម្លៃ') },
      { value: 3, label: b('Times a year: beginning, middle, end', 'ដងក្នុងមួយឆ្នាំ៖ ដើម ពាក់កណ្ដាល និងចុងឆ្នាំ') },
    ],
  },
  outlines: [{ key: 'ye', items: outline }],
  supporting: {
    intro: b(
      'These run alongside the lessons, including in March and May when there are no main lessons.',
      'សកម្មភាពទាំងនេះប្រព្រឹត្តទៅស្របនឹងមេរៀន រួមទាំងខែមីនា និងខែឧសភា ដែលមិនមានមេរៀនចម្បង។',
    ),
    items: [
      [b('Reading Routine Club', 'ក្លិបទម្លាប់អាន'),
        b('Skimming and scanning, group reading, and weekly book presentations.', 'អានរំលង និងអានស្វែងរក អានជាក្រុម និងបង្ហាញសៀវភៅប្រចាំសប្ដាហ៍។')],
      [b('Extra-curricular trainings', 'វគ្គបណ្ដុះបណ្ដាលក្រៅម៉ោងសិក្សា'),
        b('Dental health, financial literacy, reproductive health, and first aid.', 'សុខភាពមាត់ធ្មេញ ចំណេះដឹងហិរញ្ញវត្ថុ សុខភាពបន្តពូជ និងសង្គ្រោះបឋម។')],
      [b('Explore the Careers Handbook', 'ស្វែងយល់ពីសៀវភៅណែនាំអាជីព'),
        b('Choose the right major and career.', 'ជ្រើសរើសជំនាញសិក្សា និងអាជីពឱ្យបានត្រឹមត្រូវ។')],
      ['Youth Leadership Talks',
        b('Learn from role models and plan leadership next steps.', 'រៀនពីគំរូល្អ និងរៀបចំជំហានបន្ទាប់ក្នុងភាពជាអ្នកដឹកនាំ។')],
      [b('Career Connect exposure visits', 'ការចុះទស្សនកិច្ច Career Connect'),
        b('See real workplaces and build career networks.', 'ឃើញកន្លែងធ្វើការពិត និងកសាងបណ្ដាញអាជីព។')],
      [b('Skills Fairs and partner NGO events', 'ពិព័រណ៍ជំនាញ និងកម្មវិធីរបស់អង្គការដៃគូ'),
        b('Meet employers and improve employability.', 'ជួបនិយោជក និងបង្កើនឱកាសមានការងារធ្វើ។')],
      [b('Debate rounds (qualifying, semi-final, grand final)', 'ការប្រកួតជជែកដេញដោល (ជម្រុះ ពាក់កណ្ដាលផ្ដាច់ព្រ័ត្រ និងផ្ដាច់ព្រ័ត្រ)'),
        b('Compete and build public speaking skills.', 'ប្រកួតប្រជែង និងពង្រឹងជំនាញនិយាយជាសាធារណៈ។')],
      [b('Event Management', 'ការរៀបចំព្រឹត្តិការណ៍'),
        b('Plan and run a small, safe event.', 'រៀបចំ និងដំណើរការព្រឹត្តិការណ៍តូចមួយប្រកបដោយសុវត្ថិភាព។')],
      [b("Editing Students' CVs", 'ការកែ CV របស់សិស្ស'),
        b('Make sure each youth has a strong CV for job applications.', 'ធានាថាយុវជនម្នាក់ៗមាន CV ល្អសម្រាប់ដាក់ពាក្យការងារ។')],
      [b('Job and Resources Identification', 'ការស្វែងរកការងារ និងធនធាន'),
        b('Research jobs and companies, and learn how to submit a CV.', 'ស្រាវជ្រាវពីការងារ និងក្រុមហ៊ុន ហើយរៀនពីរបៀបដាក់ CV។')],
      [b('Alumni Job Refresher Training', 'វគ្គរំលឹកជំនាញការងារសម្រាប់អតីតសិស្ស'),
        b('Help former students find jobs and grow their careers.', 'ជួយអតីតសិស្សស្វែងរកការងារ និងអភិវឌ្ឍអាជីព។')],
    ],
  },
};
