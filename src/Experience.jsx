import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

export const experience = [
  { period: 'Jul 2026 — Present', role: 'Technical Advisor', org: 'GardaAI Academy', desc: 'Built major parts of the Android app, LMS, course admin panel, sales CRM and public website; migrated services to a VPS, cutting latency from 1.2s to 280ms (76.7%).', logo: 'GardaAI.webp', link: 'https://play.google.com/store/apps/details?id=com.gardaai.academy&pcampaignid=web_share' },
  { period: 'Jan — Jul 2026', role: 'AI & App Developer Intern', org: 'Neuro Amicus', desc: 'Built a Legal RAG pipeline over a 10,000+ document corpus with Llama 3.1, Qdrant and OCR validation, reaching 83% retrieval accuracy and a 78% drop in hallucinations.', logo: 'Neuroamicus.webp' },
  { period: 'May — Jul 2025', role: 'Software Developer Intern', org: 'Predictive Data Science', desc: 'Built a reusable SuperTokens auth library and RBAC microservice across 10+ endpoints; containerized with Docker and wrote 50+ tests for 93% coverage.', logo: 'PredictiveDataSciences.png', logoFit: 'contain' },
  { period: '2022 — 2026', role: 'B.Tech · Electronics & Computer Engineering', org: 'VIT Chennai', desc: 'Explored the intersection of software engineering, intelligent systems, hardware and product development; led a 50-member department as R&D Lead, CSED.', logo: 'VitChennai.webp' },
];

export default function Experience() {
  const rowRefs = useRef([]);
  const timelineRef = useRef(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(max-width:760px)').matches) return;
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) setActive(Number(e.target.dataset.i));
      });
    }, { rootMargin: '-45% 0px -45% 0px', threshold: 0 });
    rowRefs.current.forEach(el => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const el = timelineRef.current;
    if (!el || !window.matchMedia('(max-width:760px)').matches) return;
    function onScroll() {
      const center = el.scrollLeft + el.clientWidth / 2;
      let closest = 0, closestDist = Infinity;
      rowRefs.current.forEach((row, i) => {
        if (!row) return;
        const dist = Math.abs(row.offsetLeft + row.offsetWidth / 2 - center);
        if (dist < closestDist) { closestDist = dist; closest = i; }
      });
      setActive(closest);
    }
    el.addEventListener('scroll', onScroll, { passive: true });
    return () => el.removeEventListener('scroll', onScroll);
  }, []);

  const activeLogo = experience[active].logo;

  return (
    <section className="exp-sticky-section section-torn" id="experience" data-reveal>
      <div className="section-wrap wrap">
        <div className="section-heading">
          <div className="eyebrow"><span className="eyebrow-dot" />The experience behind the builder</div>
          <h2>The experience <em>behind the builder.</em></h2>
          <p>Different environments. Different challenges. One continuous journey of building.</p>
        </div>
        <div className="exp-sticky-grid">
          <div className="exp-sticky-col">
            <div className="exp-sticky-visual">
              <div className="exp-tape" />
              {activeLogo
                ? <img key={activeLogo} className={experience[active].logoFit === 'contain' ? 'logo-contain' : ''} src={`/images/${activeLogo}`} alt={experience[active].org} />
                : <img key="portrait" src="/images/prabuddha-portrait.jpg" alt="Prabuddha Verma" />}
            </div>
          </div>
          <div className="exp-timeline-col" ref={timelineRef}>
            {experience.map((e, i) => (
              <div
                className={`exp-row ${i === active ? 'is-active' : ''}`}
                key={e.role}
                ref={el => rowRefs.current[i] = el}
                data-i={i}
              >
                <span className="exp-marker">{String(i + 1).padStart(2, '0')}</span>
                <div className="exp-row-body">
                  <span className="timeline-period">{e.period}</span>
                  <h3>{e.role}</h3>
                  <span className="timeline-org">{e.org}</span>
                  <p>{e.desc}</p>
                  {e.link && <a className="text-link" href={e.link} target="_blank" rel="noreferrer">View on Play Store <ArrowUpRight size={14} /></a>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
