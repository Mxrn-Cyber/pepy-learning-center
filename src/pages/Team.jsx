import Masthead from '../components/Masthead.jsx';
import Section from '../components/Section.jsx';
import { CourseChip } from '../components/bits.jsx';
import { usePageTitle } from '../components/usePageTitle.js';
import { useHashScroll } from '../components/useHashScroll.js';
import { useLang } from '../i18n/LangContext.jsx';
import { b } from '../i18n/ui.js';
import { staff, volunteers } from '../data/team.js';
import { contact } from '../data/program.js';
import { teamPhoto } from '../data/photos.js';

const TITLE = b('Team', 'ក្រុមការងារ');
const ABOUT = b(
  'The staff and volunteers of the PEPY Learning Center, and how to contact PEPY.',
  'បុគ្គលិក និងអ្នកស្ម័គ្រចិត្តនៃមជ្ឈមណ្ឌលបណ្ដុះបណ្ដាលផេពភី និងរបៀបទាក់ទងផេពភី។',
);

export default function Team() {
  const { t, n } = useLang();
  usePageTitle(TITLE, ABOUT);
  useHashScroll(); // the Contact button links to /team#contact

  return (
    <div className="screen">
      <Masthead
        title={b('MEET THE TEAM', 'ក្រុមការងាររបស់យើង')}
        label={TITLE}
        notes={[b('Staff', 'បុគ្គលិក'), b('Volunteers', 'អ្នកស្ម័គ្រចិត្ត'), b('Contact', 'ទំនាក់ទំនង')]}
      />

      <Section
        n={1}
        label={b('Staff', 'បុគ្គលិក')}
        title={b('The Learning Center team', 'ក្រុមការងារមជ្ឈមណ្ឌលបណ្ដុះបណ្ដាល')}
      >
        <ul className="ed-people">
          {staff.map((person, i) => (
            <li key={person.name} className={person.course ? `c-${person.course}` : ''}>
              {teamPhoto(person.photo) ? (
                <img className="ed-portrait" src={teamPhoto(person.photo)} alt={person.name} loading="lazy" />
              ) : (
                <span className="ed-display ed-person-n">{n(String(i + 1).padStart(2, '0'))}</span>
              )}
              <div>
                <h3>{person.name}</h3>
                <p className="ed-person-role">{t(person.role)}</p>
                {person.background && <p className="ed-soft">{t(person.background)}</p>}
                {person.course && <CourseChip slug={person.course} />}
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section
        n={2}
        label={b('Volunteers', 'អ្នកស្ម័គ្រចិត្ត')}
        title={b('Volunteers who support the classes', 'អ្នកស្ម័គ្រចិត្តដែលជួយគាំទ្រថ្នាក់រៀន')}
      >
        <ul className="ed-themes" style={{ '--cols': 4 }}>
          {volunteers.map((person) => (
            <li key={person.name} className={`c-${person.course}`}>
              {teamPhoto(person.photo) && (
                <img className="ed-portrait" src={teamPhoto(person.photo)} alt={person.name} loading="lazy" />
              )}
              <b className="ed-tree-name">{person.name}</b>
              <span className="ed-soft">{t(person.role)}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="contact" n={3} label={b('Contact', 'ទំនាក់ទំនង')} title={b('Contact for more', 'ទំនាក់ទំនងសម្រាប់ព័ត៌មានបន្ថែម')}>
        <dl className="ed-info">
          <div>
            <dt>{t(b('Telephone', 'ទូរសព្ទ'))}</dt>
            <dd>{contact.phones.join(' · ')}</dd>
          </div>
          <div>
            <dt>{t(b('Email', 'អ៊ីមែល'))}</dt>
            <dd><a href={`mailto:${contact.email}`}>{contact.email}</a></dd>
          </div>
          <div>
            <dt>{t(b('Website', 'គេហទំព័រ'))}</dt>
            <dd><a href={contact.website} target="_blank" rel="noreferrer">{contact.website.replace('https://', '')}</a></dd>
          </div>
        </dl>
      </Section>
    </div>
  );
}
