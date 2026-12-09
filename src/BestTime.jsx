import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Rocket, Workflow, CircuitBoard, MonitorSmartphone, FlaskConical } from 'lucide-react';
import { situations } from './situations-data';
import Globe from './Globe';
import { CogCluster } from './App';

const icons = { Brain, Rocket, Workflow, CircuitBoard, MonitorSmartphone, FlaskConical };
const kEase = [0.455, 0.03, 0.515, 0.955];

// one entrance path per card index: left, top-right, curved, then repeats for the lower row
const variants = [
  { hidden: { opacity: 0, x: -50 }, show: { opacity: 1, x: 0 } },
  { hidden: { opacity: 0, x: 50, y: -30 }, show: { opacity: 1, x: 0, y: 0 } },
  { hidden: { opacity: 0, x: 30, y: 40 }, show: { opacity: 1, x: 0, y: 0 } },
  { hidden: { opacity: 0, x: -50 }, show: { opacity: 1, x: 0 } },
  { hidden: { opacity: 0, x: 50, y: 30 }, show: { opacity: 1, x: 0, y: 0 } },
  { hidden: { opacity: 0, x: -30, y: -40 }, show: { opacity: 1, x: 0, y: 0 } },
];

export default function BestTime() {
  return (
    <section className="besttime-section section-wrap wrap" id="use-cases" data-reveal>
      <div className="section-heading">
        <div className="eyebrow"><span className="eyebrow-dot" />Where engineering meets real-world problems</div>
        <h2>Where engineering meets <em>real-world problems.</em></h2>
        <p>The kinds of problems I get called in for — and the tools I reach for once I'm there.</p>
      </div>
      <div className="situation-grid">
        <div className="besttime-decor besttime-decor--br" aria-hidden="true"><CogCluster/></div>
        {situations.map((s, i) => {
          const Icon = icons[s.icon];
          return (
            <motion.div
              className="situation-card"
              key={s.n}
              variants={variants[i % variants.length]}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.55, ease: kEase, delay: (i % 3) * 0.12 }}
            >
              <div className="situation-icon"><Icon size={30} strokeWidth={1.5} /></div>
              <span className="situation-number">{s.n}</span>
              <h3>{s.title}</h3>
              <p className="situation-desc">{s.desc}</p>
              <div className="situation-sep" />
              <ul className="situation-items">
                {s.items.map(x => <li key={x}>{x}</li>)}
              </ul>
            </motion.div>
          );
        })}
      </div>
      <div className="tools-block">
        <h3 className="hand-heading tools-heading">Tools &amp; technologies</h3>
        <Globe/>
      </div>
    </section>
  );
}
