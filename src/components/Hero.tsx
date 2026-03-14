import React from 'react';

const Hero = () => {
  return (
    <section className="hero-section">
      <div className="hero-bg-container">
        <div className="hero-overlay"></div>
      </div>
      
      <div className="container" style={{ zIndex: 10, position: 'relative' }}>
        <div className="animate-fade-in" style={{ maxWidth: '850px', margin: '0 auto', textAlign: 'center' }}>
          
          <div style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'center' }}>
            <div style={{ width: '150px', height: '150px', borderRadius: '50%', overflow: 'hidden', border: '3px solid var(--accent-purple)', boxShadow: '0 0 20px rgba(178, 80, 255, 0.4)' }}>
              <img src="/profile.png" alt="Pavan Yadav" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
          </div>
          <h1 style={{ fontSize: '5rem', marginBottom: '1.5rem', letterSpacing: '-2px', lineHeight: '1.1' }}>
            Hi, I'm <span className="gradient-text">Pavan Yadav</span>
          </h1>
          
          <h2 style={{ fontSize: '2.5rem', color: 'var(--text-main)', marginBottom: '2rem', fontWeight: '500' }}>
            Generative <span style={{ color: 'var(--text-muted)' }}>AI Engineer & Data Scientist</span>
          </h2>
          
          <p style={{ fontSize: '1.3rem', color: 'var(--text-muted)', marginBottom: '3.5rem', lineHeight: '1.8', maxWidth: '750px', margin: '0 auto 3.5rem' }}>
            Building intelligent, human-centric systems using LLMs, RAG Architectures, Knowledge Graphs, and the Model Context Protocol. Passionate about exploring AGI.
          </p>
          
          <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center' }}>
            <a href="#projects" className="glass-card" style={{ padding: '1.25rem 2.5rem', fontWeight: '600', fontSize: '1.1rem', background: 'rgba(178, 80, 255, 0.1)', borderColor: 'var(--accent-cyan)' }}>
              Explore My Work
            </a>
            <a href="#experience" className="glass-card" style={{ padding: '1.25rem 2.5rem', fontWeight: '600', fontSize: '1.1rem' }}>
              View Career
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
