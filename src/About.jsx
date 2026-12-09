import React from 'react';
import { Sparkles, Layers3, TrendingUp } from 'lucide-react';

export default function About() {
  return (
    <section className="about-illustrated-section section-torn" id="about" data-reveal>
      <div className="section-wrap wrap">
        <div className="recognition-top">
          <h3 className="hand-heading">Progress, not noise.</h3>
          <p>Experiments, intellectual property and early ventures that reflect a bias toward building and learning in the real world.</p>
        </div>
        <div className="recognition-grid">
          <div className="recognition-card"><div className="recognition-icon"><Sparkles size={128} strokeWidth={1} /></div><span className="recognition-kicker">STARTUP SUPPORT</span><strong>₹2L</strong><p>Student Startup Venture support through V-NEST for Agri-Pulse.</p></div>
          <div className="recognition-card"><div className="recognition-icon"><Layers3 size={128} strokeWidth={1} /></div><span className="recognition-kicker">INTELLECTUAL PROPERTY</span><strong>02</strong><p>Published patents — see the Patents section for detail.</p></div>
          <div className="recognition-card"><div className="recognition-icon"><TrendingUp size={128} strokeWidth={1} /></div><span className="recognition-kicker">SEED FUNDING</span><strong>₹10L</strong><p>Seed funding raised for GardaAI.</p></div>
        </div>
        <p className="small-disclaimer">Oracle Cloud Infrastructure 2025 Certified Generative AI Professional. R&D Lead, CSED — led a 50-member department and supported VIT Chennai's first E-Summit (1,000+ registrations).</p>
      </div>
    </section>
  );
}
