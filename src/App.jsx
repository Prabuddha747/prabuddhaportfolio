import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Github, Linkedin, Mail, Menu, X } from 'lucide-react';
import About from './About';
import BestTime from './BestTime';
import Contact from './Contact';
import Experience from './Experience';
import { patents } from './patents-data';
import { LINKS } from './links';

gsap.registerPlugin(ScrollTrigger);
const kEase = [0.455, 0.03, 0.515, 0.955];

function waveSegs(base,amp){
  const A=[base,base+amp,base,base-amp,base,base+amp,base,base-amp,base,base+amp,base,base-amp,base];
  const n=A.length-1, dy=1/n;
  const T=A.map((v,i)=>(i===0||i===n)?0:(A[i+1]-A[i-1])/6);
  const segs=[];
  for(let i=0;i<n;i++) segs.push({x0:A[i],y0:i*dy,cp1x:A[i]+T[i],cp1y:i*dy+dy/3,cp2x:A[i+1]-T[i+1],cp2y:i*dy+2*dy/3,x1:A[i+1],y1:(i+1)*dy});
  return segs;
}
function bandPath(baseA,ampA,baseB,ampB){
  const segsA=waveSegs(baseA,ampA), segsB=waveSegs(baseB,ampB);
  let d=`M${segsA[0].x0},${segsA[0].y0} `;
  segsA.forEach(s=>d+=`C${s.cp1x},${s.cp1y} ${s.cp2x},${s.cp2y} ${s.x1},${s.y1} `);
  d+=`L${segsB[segsB.length-1].x1},${segsB[segsB.length-1].y1} `;
  for(let i=segsB.length-1;i>=0;i--){const s=segsB[i];d+=`C${s.cp2x},${s.cp2y} ${s.cp1x},${s.cp1y} ${s.x0},${s.y0} `;}
  return d+'Z';
}
function curtainBands(mirror){
  const bounds=[0,.1,.2,.3,.4,.5,.6,.7,.8,.9].map(b=>mirror?1-b:b);
  return bounds.slice(0,-1).map((b,i)=>({
    d:bandPath(b,i===0?0:.08,bounds[i+1],.08),
    fill:i%2?'#0a0a0a':'#171717',
  }));
}
const curtainBandsLeft=curtainBands(false);
const curtainBandsRight=curtainBands(true);

const projects = [
  { n:'01', title:'Gardaai', type:'Product / Venture Development', year:'Jul 2026 — Present', desc:'Built major parts of the Android app, LMS, course admin panel, sales CRM and public website for GardaAI Academy; migrated services to a VPS, cutting latency from 1.2s to 280ms.', tags:['Android','LMS','Admin Panel','CRM'], tone:'garda', metric:'76.7%', metricLabel:'latency cut after VPS migration', cover:'GardaAI.webp', mark:'firebase-icon.svg', markName:'Firebase', link:'https://play.google.com/store/apps/details?id=com.gardaai.academy&pcampaignid=web_share' },
  { n:'02', title:'Chalo Walk Par', type:'Mobile · Health Technology', year:'2025 — 2026', desc:'A walking and wellness experience built around daily missions, personalized challenges, progress insights and community motivation.', tags:['React Native','Expo','Health Connect','Firebase'], tone:'walk', metric:'100+', metricLabel:'users, live on the Play Store', cover:'ChaloWalkPar.webp', mark:'expo-icon.svg', markName:'Expo', link:'https://play.google.com/store/apps/details?id=com.chalowalkpar.app' },
  { n:'03', title:'Neuroamicus — Legal RAG Platform', type:'Generative AI · Document Intelligence', year:'2026', desc:'A Legal RAG pipeline over a 10,000+ document legal corpus with OCR validation, paired with a React Native app surfacing 300+ legal articles daily.', tags:['Llama 3.1','Qdrant','RAG','OCR'], tone:'legal', metric:'78%', metricLabel:'reduction in hallucinations', cover:'Neuroamicus.webp', mark:'qdrant-icon.svg', markName:'Qdrant' },
  { n:'07', title:'Retail Sales & Invoice AI', type:'AI · OCR · Analytics', year:'2024', desc:'An AI invoice-processing platform extracting structured data from 50+ PDF/image invoices, with ChromaDB + Gemini for contextual sales analysis.', tags:['Python','Gemini','ChromaDB','RAG'], tone:'retail', metric:'<1 min', metricLabel:'processing time, down from 3–4 min', cover:'RetailSalesAnalysis.webp', mark:'google-gemini-icon.svg', markName:'Gemini' },
];
function Hotspot({label,className=''}) { return <div className={`pv-hotspot ${className}`} tabIndex={0}><span className="pv-hotspot-dot"/><span className="pv-hotspot-tip">{label}</span></div>; }
function SectionHeading({eyebrow,title,sub}) { return <div className="section-heading"><div className="eyebrow"><span className="eyebrow-dot"/>{eyebrow}</div><h2>{title}</h2>{sub && <p>{sub}</p>}</div>; }
function ProjectVisual({tone, cover, metric, metricLabel, n}) { return <div className={`project-visual ${tone}`}><img className="visual-cover" src={`/images/${cover}`} alt="" draggable="false"/><div className="visual-top"><span>PROJECT / PREVIEW</span><span>↗</span></div><Hotspot label={`${metric} · ${metricLabel}`} className="visual-pv-hotspot"/><div className="visual-bottom"><span>PRABUDDHA / LAB</span><span>{n}</span></div></div>; }
// Connects project cards bottom-to-top (reverse DOM order) to show the build flow: retail -> steering -> ... -> gardaai.
function FlowArrows({containerRef}) {
  const svgRef = useRef(null);
  useEffect(() => {
    const container = containerRef.current;
    const svg = svgRef.current;
    if (!container || !svg) return;
    function draw() {
      const rect = container.getBoundingClientRect();
      const cards = Array.from(container.querySelectorAll('.project-card')).reverse();
      const boxes = cards.map(c => { const r = c.getBoundingClientRect(); return { left: r.left - rect.left, top: r.top - rect.top, right: r.right - rect.left, bottom: r.bottom - rect.top, cx: r.left - rect.left + r.width / 2, cy: r.top - rect.top + r.height / 2 }; });
      const isMobile = window.innerWidth <= 760;
      const strokeW = isMobile ? 2 : 3;
      const markerSize = isMobile ? 14 : 33;
      svg.setAttribute('viewBox', `0 0 ${rect.width} ${rect.height}`);
      svg.innerHTML = boxes.slice(0, -1).map((A, i) =>
        // Each arrow gets its own marker so the arrowhead can fade in only once the tail's draw-in animation reaches it (transition-delay matches the stroke-dashoffset duration below).
        `<defs><marker id="flow-arrowhead-${i}" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="${markerSize}" markerHeight="${markerSize}" markerUnits="userSpaceOnUse" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#111" style="opacity:0;transition:opacity .15s linear .55s"/></marker></defs>`
      ).join('') +
        boxes.slice(0, -1).map((A, i) => {
          const B = boxes[i + 1];
          // Connect the facing edges: left/right at mid-height for side-by-side cards, top/bottom when they share a column, and the source's facing side into the target's bottom when they share neither (a true diagonal) — so the path never cuts across a card's text. Same hook direction every time (control point biased toward the end, like a J-curve).
          const sameCol = Math.abs(A.cx - B.cx) < (A.right - A.left) * 0.3;
          const sameRow = Math.abs(A.cy - B.cy) < (A.bottom - A.top) * 0.3;
          const aIsRight = A.cx > B.cx;
          let x1, y1, x2, y2;
          if (sameCol) {
            const aBelow = A.cy > B.cy;
            x1 = A.cx; y1 = aBelow ? A.top : A.bottom;
            x2 = B.cx; y2 = aBelow ? B.bottom : B.top;
          } else if (sameRow) {
            x1 = aIsRight ? A.left : A.right; y1 = A.cy;
            x2 = aIsRight ? B.right : B.left; y2 = B.cy;
          } else {
            x1 = aIsRight ? A.left : A.right; y1 = A.cy;
            x2 = B.cx; y2 = B.bottom - 26;
          }
          const dx = x2 - x1, dy = y2 - y1, dist = Math.hypot(dx, dy) || 1;
          const nx = -dy / dist, ny = dx / dist, bow = Math.min(dist * 0.35, 80);
          const mx = x1 + dx * 0.7 + nx * bow, my = y1 + dy * 0.7 + ny * bow;
          return `<path class="flow-path" d="M${x1},${y1} Q${mx},${my} ${x2},${y2}" fill="none" stroke="#111" stroke-width="${strokeW}" stroke-linecap="round" marker-end="url(#flow-arrowhead-${i})"/>`;
        }).join('');

      // Draw each arrow from its origin to its endpoint as it scrolls into view.
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.style.strokeDashoffset = '0';
          const markerId = entry.target.getAttribute('marker-end').slice(5, -1);
          svg.querySelector(`#${markerId} path`).style.opacity = '1';
          io.unobserve(entry.target);
        });
      }, { rootMargin: '0px 0px -50% 0px' });
      svg.querySelectorAll('path.flow-path').forEach((p) => {
        const len = p.getTotalLength();
        p.style.strokeDasharray = len;
        p.style.strokeDashoffset = len;
        p.style.transition = 'stroke-dashoffset .55s cubic-bezier(.16,1,.3,1)';
        io.observe(p);
      });
    }
    draw();
    const ro = new ResizeObserver(draw);
    ro.observe(container);
    return () => ro.disconnect();
  }, [containerRef]);
  return <svg ref={svgRef} className="flow-overlay" aria-hidden="true"/>;
}
function ProjectCard({p, offset}) { return <a href={p.link||'#contact'} {...(p.link?{target:'_blank',rel:'noreferrer'}:{})} className={`project-card ${offset?'offset-card':''}`} key={p.n}><ProjectVisual tone={p.tone} cover={p.cover} metric={p.metric} metricLabel={p.metricLabel} n={p.n}/><div className="project-meta"><span>{p.n} / {p.type}</span><span>{p.status==='Published'?`Published ${p.date}`:p.year}</span></div><div className="project-title-row"><h3>{p.title}</h3><span className="round-arrow"><ArrowUpRight size={18}/></span></div><p>{p.desc}</p><div className="project-tags">{p.tags.map(t=><span key={t}>{t}</span>)}</div><div className="project-metric"><strong>{p.metric}</strong><span>{p.metricLabel}</span></div></a>; }
function HeroSquiggle() {
  return <svg className="hero-squiggle" viewBox="0 0 220 24" fill="none">
    <path d="M0 14L16.9 10L33.8 22L50.8 8L67.7 16L84.6 20L101.5 6L118.5 4L135.4 20L152.3 12L169.2 22L186.2 10L203.1 10L220 20" stroke="var(--yellow-bright)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>;
}
export function CogCluster() {
  return <div className="cog-loader">
    <div className="cog cog-top"><div/><div/><div/><div className="cog-hole"/></div>
    <div className="cog cog-left"><div/><div/><div/><div className="cog-hole"/></div>
    <div className="cog cog-bottom"><div/><div/><div/><div className="cog-hole"/></div>
  </div>;
}
function PageLoader({ hide }) {
  return <div className={`page-loader${hide ? ' hide' : ''}`}>
    <CogCluster/>
    <span className="rpm-label">Loading</span>
  </div>;
}
function HeroPortrait() {
  return <div className="portrait-stage portrait-cutout">
    <img className="cutout-img" src="/images/prabuddha-noBG.webp" alt="Prabuddha Verma" draggable="false"/>
    <div className="hero-nameplate"><strong>Prabuddha Verma</strong><span>AI Engineer &amp; Builder</span></div>
  </div>;
}
function App() {
  const [role,setRole] = useState(0); const [menuOpen,setMenuOpen] = useState(false); const [scrolled,setScrolled] = useState(false); const [resumeOpen,setResumeOpen] = useState(false); const [loaded,setLoaded] = useState(false); const [headerHidden,setHeaderHidden] = useState(false);
  const gridRef = useRef(null);
  const workSectionRef = useRef(null);
  const curtainLeftRef = useRef(null);
  const curtainRightRef = useRef(null);
  useEffect(()=>{
    const minTime = new Promise(r=>setTimeout(r,900));
    const pageLoad = document.readyState==='complete' ? Promise.resolve() : new Promise(r=>window.addEventListener('load',r,{once:true}));
    Promise.all([minTime,pageLoad]).then(()=>setLoaded(true));
  },[]);
  useEffect(()=>{const t=setInterval(()=>setRole(v=>(v+1)%3),2400);return()=>clearInterval(t)},[]);
  useEffect(()=>{function onScroll(){setScrolled(window.scrollY>500)}window.addEventListener('scroll',onScroll,{passive:true});return()=>window.removeEventListener('scroll',onScroll)},[]);
  useEffect(()=>{
    let stopTimer;
    function onScroll(){
      if(window.matchMedia('(max-width:760px)').matches&&!menuOpen){
        setHeaderHidden(window.scrollY>80);
        clearTimeout(stopTimer);
        stopTimer=setTimeout(()=>setHeaderHidden(false),180);
      }
    }
    window.addEventListener('scroll',onScroll,{passive:true});
    return()=>{window.removeEventListener('scroll',onScroll);clearTimeout(stopTimer)};
  },[menuOpen]);
  useEffect(()=>{
    const ctx = gsap.context(()=>{
      gsap.utils.toArray('[data-reveal]').forEach(el=>{
        gsap.fromTo(el,{opacity:0,y:40},{opacity:1,y:0,duration:.9,ease:kEase,scrollTrigger:{trigger:el,start:'top 85%',toggleActions:'play none none reverse'}});
      });
      if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
        gsap.to(curtainLeftRef.current,{xPercent:-100,ease:'none',scrollTrigger:{trigger:workSectionRef.current,start:'top 60%',end:'top -40%',scrub:1.2}});
        gsap.to(curtainRightRef.current,{xPercent:100,ease:'none',scrollTrigger:{trigger:workSectionRef.current,start:'top 60%',end:'top -40%',scrub:1.2}});
      }
    });
    return ()=>ctx.revert();
  },[]);
  const roles=['AI Engineer.','Product Builder.','Systems Engineer.'];
  const nav=[['Experience','#experience'],['Work','#work'],['About','#about'],['Contact','#contact']];
  return <>
    <PageLoader hide={loaded}/>
    <header className={`site-header${headerHidden?' header-hidden':''}`}><a className="wordmark" href="#top">Prabuddha<span>.</span></a><nav className={scrolled?'nav-hidden':''}>{nav.map(([n,h])=><a key={n} href={h}>{n}</a>)}</nav><button className="button header-cta" onClick={()=>setResumeOpen(true)}>View resume <ArrowUpRight size={14}/></button><button className="menu-toggle" onClick={()=>setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-label="Toggle navigation">{menuOpen?<X/>:<Menu/>}</button></header>
    {menuOpen&&<div className="mobile-menu">{nav.map(([n,h])=><a key={n} href={h} onClick={()=>setMenuOpen(false)}>{n}<ArrowUpRight size={16}/></a>)}<a href="#" onClick={e=>{e.preventDefault();setMenuOpen(false);setResumeOpen(true)}}>View resume <ArrowUpRight size={16}/></a></div>}
    {resumeOpen&&<div className="resume-modal" onClick={()=>setResumeOpen(false)}><div className="resume-modal-box" onClick={e=>e.stopPropagation()}><button className="resume-modal-close" onClick={()=>setResumeOpen(false)} aria-label="Close resume preview"><X size={18}/></button><iframe src={LINKS.resumePreview} title="Resume preview"/><a className="button button-dark resume-modal-open" href={LINKS.resume} target="_blank" rel="noreferrer">Open in new tab <ArrowUpRight size={14}/></a></div></div>}
    <nav className={`side-nav ${scrolled?'is-visible':''}`} aria-hidden={!scrolled}>{nav.map(([n,h])=><a key={n} href={h}>{n}</a>)}</nav>
    <main id="top">
      <section className="hero section-torn" data-enter>
        <div className="section-wrap wrap hero-wrap">
        <motion.div className="hero-copy" initial={{opacity:0,y:28}} animate={{opacity:1,y:0}} transition={{duration:.8,ease:kEase}}><h1><span className="hello">Hello,</span><span className="hero-row"><span className="hero-side">I am</span><span className="hero-name">Prabuddha Verma,</span></span><span className="role-line"><mark className="hl">{roles[role]}</mark><span className="typing-caret"/></span></h1><HeroSquiggle/><p className="hero-tagline">Product Engineering | Applied AI | Electronics &amp; Computer Engineering, VIT Chennai</p><p className="hero-description">I've taken products from a founder's first sketch all the way to the Play Store — <strong>GardaAI Academy</strong> now serves 2,000+ people, <strong>Chalo Walk Par</strong> is live and growing, and two of my ideas have turned into patents along the way.</p><div className="hero-actions"><a className="button button-dark" href="#work">Explore my work <ArrowUpRight size={16}/></a><a className="button button-light" href="#contact">Say hello <ArrowUpRight size={16}/></a></div></motion.div>
        <motion.div className="hero-portrait-wrap" initial={{opacity:0,y:28}} animate={{opacity:1,y:0}} transition={{duration:.8,ease:kEase,delay:.15}}><HeroPortrait/></motion.div>
        <ul className="hero-checklist"><li>Ships real products, not just prototypes</li><li>Owns the architecture, not just the code</li><li>Builds for scale from day one</li><li>Thinks like a founder, not just an engineer</li><li>Open to full-time, freelance &amp; everything between</li></ul>
        <div className="hero-index">PORTFOLIO / 2026 <span>SCROLL TO EXPLORE ↓</span></div>
        </div>
      </section>
      <Experience/>
      <section className="work-section curtain-stage" id="work" data-reveal ref={workSectionRef}>
        <svg width="0" height="0" style={{position:'absolute'}} aria-hidden="true"><defs>
          <clipPath id="curtainWaveLeft" clipPathUnits="objectBoundingBox"><path d="M0,0 L0.9,0 C0.9,0.0278 0.98,0.0556 0.98,0.0833 C0.98,0.1111 0.9267,0.1389 0.9,0.1667 C0.8733,0.1944 0.82,0.2222 0.82,0.25 C0.82,0.2778 0.8733,0.3056 0.9,0.3333 C0.9267,0.3611 0.98,0.3889 0.98,0.4167 C0.98,0.4444 0.9267,0.4722 0.9,0.5 C0.8733,0.5278 0.82,0.5556 0.82,0.5833 C0.82,0.6111 0.8733,0.6389 0.9,0.6667 C0.9267,0.6944 0.98,0.7222 0.98,0.75 C0.98,0.7778 0.9267,0.8056 0.9,0.8333 C0.8733,0.8611 0.82,0.8889 0.82,0.9167 C0.82,0.9444 0.9,0.9722 0.9,1 L0,1 Z"/></clipPath>
          <clipPath id="curtainWaveRight" clipPathUnits="objectBoundingBox"><path d="M1,0 L0.1,0 C0.1,0.0278 0.02,0.0556 0.02,0.0833 C0.02,0.1111 0.0733,0.1389 0.1,0.1667 C0.1267,0.1944 0.18,0.2222 0.18,0.25 C0.18,0.2778 0.1267,0.3056 0.1,0.3333 C0.0733,0.3611 0.02,0.3889 0.02,0.4167 C0.02,0.4444 0.0733,0.4722 0.1,0.5 C0.1267,0.5278 0.18,0.5556 0.18,0.5833 C0.18,0.6111 0.1267,0.6389 0.1,0.6667 C0.0733,0.6944 0.02,0.7222 0.02,0.75 C0.02,0.7778 0.0733,0.8056 0.1,0.8333 C0.1267,0.8611 0.18,0.8889 0.18,0.9167 C0.18,0.9444 0.1,0.9722 0.1,1 L1,1 Z"/></clipPath>
        </defs></svg>
        <div className="curtain-panel curtain-panel--left" ref={curtainLeftRef}>
          <svg viewBox="0 0 1 1" preserveAspectRatio="none" className="curtain-fold-svg">{curtainBandsLeft.map((b,i)=><path key={i} d={b.d} fill={b.fill}/>)}</svg>
        </div>
        <div className="curtain-panel curtain-panel--right" ref={curtainRightRef}>
          <svg viewBox="0 0 1 1" preserveAspectRatio="none" className="curtain-fold-svg">{curtainBandsRight.map((b,i)=><path key={i} d={b.d} fill={b.fill}/>)}</svg>
        </div>
        <div className="section-wrap wrap"><SectionHeading eyebrow="Selected work / 01—04" title={<>Products made <em>real.</em></>} sub="A selection of products and systems I've helped bring to life — from intelligent agriculture to AI-powered applications."/><div className="project-grid" ref={gridRef}>
  <FlowArrows containerRef={gridRef}/>
  {projects.slice(0,3).map((p,i)=><ProjectCard p={p} offset={i%2} key={p.n}/>)}
  <div className="patent-divider"><span>Patent</span></div>
  {patents.map((p,i)=><ProjectCard p={p} offset={i%2} key={p.n}/>)}
  {projects.slice(3).map((p,i)=><ProjectCard p={p} offset={i%2} key={p.n}/>)}
</div><div className="section-footnote"><span>MORE EXPERIMENTS, BUILDS & RESEARCH IN PROGRESS</span><a href={LINKS.github} target="_blank" rel="noreferrer">Explore GitHub <ArrowUpRight size={14}/></a></div></div></section>
      <BestTime/>
      <section className="process-section section-torn" data-reveal><div className="section-wrap wrap"><SectionHeading eyebrow="From idea to impact" title={<>How I turn ideas into <em>working products.</em></>} sub="A flexible process that keeps the problem, the system and the people using it in focus."/><div className="process-grid"><div className="process-step"><span>01 / DISCOVER</span><h3>Understand the real problem.</h3><p>Clarify the user, constraints and desired outcome before choosing a technology.</p></div><div className="process-step"><span>02 / ARCHITECT</span><h3>Design the system.</h3><p>Map the experience, data flow, model or service boundaries and technical trade-offs.</p></div><div className="process-step"><span>03 / BUILD</span><h3>Make it tangible.</h3><p>Develop the product in focused iterations, validating the important assumptions early.</p></div><div className="process-step"><span>04 / IMPROVE</span><h3>Measure and refine.</h3><p>Test the result, learn from real usage and improve what creates meaningful value.</p></div></div></div></section>
      <About/>
      <Contact/>
    </main>
    <footer className="site-footer"><div className="footer-top"><a className="wordmark" href="#top">Prabuddha<span>.</span></a><span className="footer-note">Curiosity into capability.<br/>Ideas into impact.</span><div className="social-links"><a href={LINKS.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17}/></a><a href={LINKS.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17}/></a><a href={LINKS.emailCompose} target="_blank" rel="noreferrer" aria-label="Email"><Mail size={17}/></a></div></div><div className="footer-bottom"><span>© 2026 PRABUDDHA VERMA</span><span>DESIGNED WITH INTENTION · BUILT WITH CURIOSITY</span><a href="#top">BACK TO TOP ↑</a></div></footer>
  </>;
}
export default App;
