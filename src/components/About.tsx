import React from 'react';

const About = () => {
  return (
    <section id="about" className="section" style={{ backgroundColor: 'rgba(255,255,255,0.02)' }}>
      <div className="container">
        <h2 className="section-title animate-fade-in delay-100">About <span className="gradient-text">Me</span></h2>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem', alignItems: 'center' }}>
          {/* Text Content */}
          <div className="glass-card animate-fade-in delay-200">
            <p style={{ fontSize: '1.1rem', marginBottom: '1.5rem', color: 'var(--text-muted)' }}>
              I am an experienced AI Engineer with 3 years focusing heavily on Generative and Agentic AI. My work revolves around developing highly capable, intelligent systems that leverage large language models, Retrieval-Augmented Generation (RAG), and advanced data analytics.
            </p>
            <p style={{ fontSize: '1.1rem', marginBottom: '1.5rem', color: 'var(--text-muted)' }}>
              I possess a strong foundation in Mathematics and Statistics, having spent 6+ years as a Subject Matter Expert and team mentor. This deep mathematical background empowers me to build and understand complex ML algorithms, from deep learning architectures to the probabilistic underpinnings of transformers.
            </p>
            <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)' }}>
              Furthermore, I'm a published author in LLM reasoning research, investigating token prediction and the Theory of Mind capabilities of systems like GPT-2 and LLaMA-2. I am deeply driven by the challenge of advancing towards safe and transformative Artificial General Intelligence (AGI).
            </p>
          </div>

          {/* Decorative Visuals */}
          <div className="animate-fade-in delay-300" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', position: 'relative' }}>
            <div className="glass-card" style={{ padding: '0.5rem', transform: 'rotate(-2deg)', transition: 'transform 0.3s', cursor: 'default' }}>
              <img src="/capture1.jpg" alt="AI Concept Visualization" style={{ width: '100%', borderRadius: '8px', opacity: 0.85, filter: 'contrast(1.1) brightness(0.9)' }} />
            </div>
            <div className="glass-card" style={{ padding: '0.5rem', transform: 'rotate(2deg)', transition: 'transform 0.3s', cursor: 'default' }}>
              <img src="/capture2.jpg" alt="System Flow Concept" style={{ width: '100%', borderRadius: '8px', opacity: 0.85, filter: 'contrast(1.1) brightness(0.9)' }} />
            </div>
            
            {/* Glow effect behind the decorative images */}
            <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '80%', height: '80%', background: 'radial-gradient(circle, rgba(178,80,255,0.15) 0%, rgba(0,0,0,0) 70%)', zIndex: -1, filter: 'blur(40px)' }}></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
