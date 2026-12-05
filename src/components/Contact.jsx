import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Copy, Mail, MessageCircle } from 'lucide-react';
import { profile } from '../data/profile.js';
import { GithubIcon } from './icons.jsx';
import Reveal from './Reveal.jsx';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <Reveal className="contact-card">
          <div className="contact-glow" aria-hidden="true" />
          <span className="eyebrow">Contact</span>
          <h2>Let&apos;s work together</h2>
          <p>
            Have a project in mind, an opportunity, or just want to say hi? My inbox is always
            open, and I&apos;ll do my best to get back to you.
          </p>

          <div className="contact-actions">
            <a href={`mailto:${profile.email}`} className="btn btn-primary">
              <Mail size={18} /> Send an email
            </a>
            <a
              href={`https://wa.me/${profile.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost"
            >
              <MessageCircle size={18} /> WhatsApp
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost"
            >
              <GithubIcon size={18} /> GitHub
            </a>
          </div>

          <button type="button" className="copy-email" onClick={copyEmail}>
            <span>{profile.email}</span>
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={copied ? 'done' : 'copy'}
                className={`copy-state ${copied ? 'is-done' : ''}`}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18 }}
              >
                {copied ? <Check size={16} /> : <Copy size={16} />}
                {copied ? 'Copied!' : 'Copy'}
              </motion.span>
            </AnimatePresence>
          </button>
          <span className="sr-only" aria-live="polite">
            {copied ? 'Email address copied to clipboard' : ''}
          </span>
        </Reveal>
      </div>
    </section>
  );
}
