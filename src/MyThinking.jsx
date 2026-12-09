import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { stages, principles } from './thinking-data';

gsap.registerPlugin(ScrollTrigger);
const kEase = [0.455, 0.03, 0.515, 0.955];

export default function MyThinking() {
  const chainRef = useRef(null);
  const fillRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(fillRef.current, { width: '0%' }, {
        width: '100%',
        ease: 'none',
        scrollTrigger: { trigger: chainRef.current, start: 'top 75%', end: 'bottom 60%', scrub: 0.6 },
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <section className="thinking-section" id="thinking" data-reveal>
      <div className="section-wrap wrap">
        <div className="section-heading">
          <div className="eyebrow"><span className="eyebrow-dot" />How I think</div>
          <h2>How I think about <em>building things.</em></h2>
          <p>I don't start with the technology. I start with the problem, the people using it and the outcome that actually matters.</p>
        </div>
        <div className="stage-chain" ref={chainRef}>
          <div className="stage-chain-line"><div className="stage-chain-fill" ref={fillRef} /></div>
          {stages.map(s => (
            <div className="stage-node" key={s}><span className="stage-dot" />{s}</div>
          ))}
        </div>
      </div>
      <div className="principle-panels">
        {principles.map((p, i) => (
          <motion.div
            className={`principle-panel ${i % 2 ? 'panel-white' : 'panel-yellow'}`}
            key={p.n}
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, ease: kEase }}
          >
            <div className="section-wrap wrap principle-inner">
              <span className="principle-number">{p.n}</span>
              <h3>{p.title}</h3>
              <p>{p.desc}</p>
              <span className="sticky-note">note to self</span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
