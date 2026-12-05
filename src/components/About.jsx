import { Cake, GraduationCap, Mail, Phone, User } from 'lucide-react';
import { profile } from '../data/profile.js';
import Reveal from './Reveal.jsx';
import SectionHeading from './SectionHeading.jsx';

const details = [
  { icon: User, label: 'Name', value: profile.name },
  { icon: GraduationCap, label: 'Study', value: `Computer Science, ${profile.campus}` },
  { icon: Cake, label: 'Date of birth', value: profile.birthDate },
  { icon: Mail, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
  { icon: Phone, label: 'Phone', value: profile.phone, href: `tel:${profile.phone}` },
];

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <SectionHeading eyebrow="About me" title="A little about who I am" />

        <div className="about-grid">
          <Reveal className="about-text">
            {profile.about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </Reveal>

          <ul className="about-details">
            {details.map(({ icon: Icon, label, value, href }, i) => (
              <Reveal as="li" key={label} delay={0.06 * i} className="detail-card">
                <span className="detail-icon">
                  <Icon size={18} />
                </span>
                <span className="detail-text">
                  <span className="detail-label">{label}</span>
                  {href ? (
                    <a href={href} className="detail-value">{value}</a>
                  ) : (
                    <span className="detail-value">{value}</span>
                  )}
                </span>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
