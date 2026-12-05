import { motion } from 'motion/react';
import { Quote } from 'lucide-react';
import { quote, skills } from '../data/profile.js';
import Reveal from './Reveal.jsx';
import SectionHeading from './SectionHeading.jsx';

export default function Skills() {
  return (
    <section id="skills" className="section section-alt">
      <div className="container">
        <SectionHeading
          eyebrow="Skills"
          title="My programming skills"
          description="The languages I work with most, and how comfortable I currently feel with each."
        />

        <div className="skills-grid">
          {skills.map((skill, i) => (
            <Reveal key={skill.name} delay={0.08 * i} className="skill-card">
              <div className="skill-head">
                <span className="skill-name">
                  <span className="skill-swatch" style={{ background: skill.color }} />
                  {skill.name}
                </span>
                <span className="skill-percent">{skill.level}%</span>
              </div>
              <div
                className="skill-track"
                role="progressbar"
                aria-label={`${skill.name} proficiency`}
                aria-valuenow={skill.level}
                aria-valuemin={0}
                aria-valuemax={100}
              >
                <motion.div
                  className="skill-fill"
                  style={{ background: skill.color }}
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true, amount: 0.6 }}
                  transition={{ duration: 1.2, delay: 0.15 + 0.08 * i, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>
              <p className="skill-note">{skill.note}</p>
            </Reveal>
          ))}
        </div>

        <Reveal as="figure" className="quote-card" delay={0.1}>
          <Quote size={28} className="quote-icon" aria-hidden="true" />
          <blockquote>{quote.text}</blockquote>
          <figcaption>{quote.author}</figcaption>
        </Reveal>
      </div>
    </section>
  );
}
