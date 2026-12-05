import { motion } from 'motion/react';
import { ArrowDown, ArrowRight, Mail } from 'lucide-react';
import { profile, skills } from '../data/profile.js';
import { GithubIcon } from './icons.jsx';

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

export default function Hero() {
  const quoted = skills.map((s) => `"${s.name}"`);
  const stackLines = [];
  for (let i = 0; i < quoted.length; i += 2) stackLines.push(quoted.slice(i, i + 2).join(', '));

  return (
    <section id="home" className="hero">
      <div className="hero-bg" aria-hidden="true">
        <div className="blob blob-1" />
        <div className="blob blob-2" />
        <div className="grid-pattern" />
      </div>

      <div className="container hero-inner">
        <motion.div className="hero-copy" variants={container} initial="hidden" animate="show">
          <motion.span variants={item} className="hero-badge">
            <span className="wave" aria-hidden="true">👋</span> Hello there!
          </motion.span>

          <motion.h1 variants={item}>
            I&apos;m <span className="gradient-text">{profile.name}</span>
          </motion.h1>

          <motion.p variants={item} className="hero-intro">
            {profile.intro}
          </motion.p>

          <motion.div variants={item} className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              View my work <ArrowRight size={18} />
            </a>
            <a href="#contact" className="btn btn-ghost">
              Hire me
            </a>
          </motion.div>

          <motion.div variants={item} className="hero-socials">
            <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile">
              <GithubIcon size={20} />
            </a>
            <a href={`mailto:${profile.email}`} aria-label="Send me an email">
              <Mail size={20} />
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          className="code-card"
          initial={{ opacity: 0, y: 30, rotate: 2 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden="true"
        >
          <div className="code-card-bar">
            <span /><span /><span />
            <em>about-me.js</em>
          </div>
          <pre>
            <code>
              <span className="tk-key">const</span> <span className="tk-var">{profile.shortName.toLowerCase()}</span> = {'{'}
              {'\n  '}role: <span className="tk-str">&quot;{profile.role}&quot;</span>,
              {'\n  '}campus: <span className="tk-str">&quot;{profile.campus}&quot;</span>,
              {'\n  '}stack: [
              {stackLines.map((line) => (
                <span key={line}>
                  {'\n    '}<span className="tk-str">{line}</span>,
                </span>
              ))}
              {'\n  '}],
              {'\n  '}alwaysLearning: <span className="tk-key">true</span>,
              {'\n'}{'}'};
            </code>
          </pre>
        </motion.div>
      </div>

      <a href="#about" className="scroll-cue" aria-label="Scroll to About section">
        <ArrowDown size={18} />
      </a>
    </section>
  );
}
