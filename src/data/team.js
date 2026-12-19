// The Learning Center team. Sources: curriculum section 8 and the team slide.
// Work names, roles and portraits only. No personal contact details.
// `photo` is the file name in src/assets/photos/team/ (without the file ending).
import { b } from "../i18n/ui.js";

export const staff = [
  {
    name: "Soury Phonn",
    photo: "soury",
    role: b("Program Manager", "ប្រធានគ្រប់គ្រងកម្មវិធី"),
  },
  {
    name: "Sokvoeun Choeng",
    photo: "sokvoeun",
    role: b("English Learning Project Officer", "មន្ត្រីគម្រោងភាសាអង់គ្លេស"),
    course: "english",
    background: b(
      "Teaching English since 2021; completing a bachelor's degree in TESOL at Paññasastra University of Cambodia; trained with Interactive Teacher Training of Siem Reap (ITTSR).",
      "បង្រៀនភាសាអង់គ្លេសតាំងពីឆ្នាំ២០២១ កំពុងបញ្ចប់បរិញ្ញាបត្រ TESOL នៅសាកលវិទ្យាល័យបញ្ញាសាស្ត្រកម្ពុជា និងបានទទួលការបណ្ដុះបណ្ដាលពី Interactive Teacher Training of Siem Reap (ITTSR)។",
    ),
  },
  {
    name: "Lao Thomorn",
    photo: "thomorn",
    role: b("ICT Teacher", "គ្រូព័ត៌មានវិទ្យា និងសារគមនាគមន៍"),
    course: "ict",
    background: b(
      "Bachelor's degree in IT Engineering, Royal University of Phnom Penh; ICT teacher at PEPY for 12 months.",
      "បរិញ្ញាបត្រវិស្វកម្មព័ត៌មានវិទ្យា សាកលវិទ្យាល័យភូមិន្ទភ្នំពេញ និងជាគ្រូព័ត៌មានវិទ្យា និងសារគមនាគមន៍ នៅផេពភីរយៈពេល ១២ ខែ។",
    ),
  },
  {
    name: "BY Dena",
    photo: "dena",
    role: b(
      "Youth Empowerment Project Officer",
      "មន្ត្រីគម្រោងកសាងសមត្ថភាពយុវជន",
    ),
    course: "ye",
    background: b(
      "Pursuing a master's in management at the University of South-East Asia; bachelor's in accounting from Vanda Institute; 4 years as a soft skills trainer.",
      "កំពុងសិក្សាថ្នាក់អនុបណ្ឌិតផ្នែកគ្រប់គ្រង នៅសាកលវិទ្យាល័យអាស៊ីអាគ្នេយ៍ បរិញ្ញាបត្រគណនេយ្យពីវិទ្យាស្ថានវ៉ាន់ដា និងមានបទពិសោធ ៤ ឆ្នាំជាអ្នកបណ្ដុះបណ្ដាលជំនាញទន់។",
    ),
  },
];

export const volunteers = [
  {
    name: "David",
    photo: "david",
    role: b("English Volunteer", "អ្នកស្ម័គ្រចិត្តភាសាអង់គ្លេស"),
    course: "english",
  },
  {
    name: "Sreynith",
    photo: "sreynith",
    role: b("English Volunteer", "អ្នកស្ម័គ្រចិត្តភាសាអង់គ្លេស"),
    course: "english",
  },
  {
    name: "Phally",
    photo: "phally",
    role: b("YE Volunteer", "អ្នកស្ម័គ្រចិត្តកសាងសមត្ថភាពយុវជន"),
    course: "ye",
  },
  {
    name: "Sony",
    photo: "sony",
    role: b("ICT Volunteer", "អ្នកស្ម័គ្រចិត្តព័ត៌មានវិទ្យា"),
    course: "ict",
  },
];
