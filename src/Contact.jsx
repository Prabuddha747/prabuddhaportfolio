import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Linkedin, Github, Mail } from 'lucide-react';
import { LINKS } from './links';

const kEase = [0.455, 0.03, 0.515, 0.955];

function DoodleArrow({ className = '' }) {
  return (
    <svg className={`doodle-arrow ${className}`} viewBox="0 0 120 60" fill="none">
      <path d="M4 50C30 10 70 8 100 30" stroke="#111" strokeWidth="3" strokeLinecap="round" />
      <path d="M86 20L100 30L92 44" stroke="#111" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Contact() {
  return (
    <section className="contact-illustrated-section" id="contact" data-reveal>
      <div className="section-wrap wrap contact-illustrated-grid">
        <motion.div
          className="contact-illustrated-copy"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: kEase }}
        >
          <div className="eyebrow"><span className="eyebrow-dot" />Have something in mind?</div>
          <h2 className="hand-heading">Let's build something.</h2>
          <p>Have a product idea, an interesting problem or a potential collaboration? I'd love to hear what you're working on.</p>
          <a className="button button-light contact-button" href={LINKS.emailCompose} target="_blank" rel="noreferrer">Start a conversation <ArrowUpRight size={16} /></a>
          <DoodleArrow className="contact-arrow" />
        </motion.div>
        <div className="contact-sticky-stack">
          <a href={LINKS.linkedin} target="_blank" rel="noreferrer" className="sticky-note contact-sticky s1"><Linkedin size={16} /> LinkedIn</a>
          <a href={LINKS.github} target="_blank" rel="noreferrer" className="sticky-note contact-sticky s2"><Github size={16} /> GitHub</a>
          <a href={LINKS.emailCompose} target="_blank" rel="noreferrer" className="sticky-note contact-sticky s3"><Mail size={16} /> Email me</a>
        </div>
      </div>
    </section>
  );
}
