'use client';

import React from 'react';

const Solutions = () => {
  const solutions = [
    "Agentic AI systems that plan, reason, and act with minimal human input",
    "Domain-Specific Chatbots",
    "Document Data Extraction",
    "Text Summarization",
    "Translation",
    "Text Classification",
    "Pretraining of LLMs",
    "Fine-tuning of LLMs",
    "Agentic Fine-tuning of LLMs",
    "Reinforcement Learning with Human Feedback (RLHF)",
    "Retrieval-Augmented Generation (RAG)",
    "Predictive Machine Learning Models",
    "Real-Time Object Detection",
    "Scalable Model Deployment",
    "Data-to-Insights Automation",
    "LLM Cost Optimization Strategy"
  ];

  const visionPoints = [
    "Build AI solutions that are technically sound, scalable, and human-centric.",
    "Drive innovation in sectors like healthcare, finance, and manufacturing.",
    "Stay ahead of the curve by constantly learning and applying emerging AI trends."
  ];

  return (
    <section id="solutions" className="section">
      <div className="container">
        
        {/* Solutions Section */}
        <div style={{ marginBottom: '6rem' }}>
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2 className="section-title animate-fade-in delay-100" style={{ marginBottom: '1rem' }}>
              Solutions I <span className="gradient-text">Build</span>
            </h2>
            <p className="animate-fade-in delay-200" style={{ color: 'var(--text-muted)', fontSize: '1.2rem', maxWidth: '800px', margin: '0 auto' }}>
              Delivering high-impact, state-of-the-art intelligent systems.
            </p>
          </div>
          
          <div className="animate-fade-in delay-300" style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'center', maxWidth: '1000px', margin: '0 auto' }}>
            {solutions.map((sol, idx) => (
              <div key={idx} className="glass-card" style={{ padding: '0.8rem 1.5rem', display: 'flex', alignItems: 'center', gap: '0.8rem', borderRadius: '50px', background: 'rgba(20,20,25,0.6)', border: '1px solid rgba(178, 80, 255, 0.2)', transition: 'transform 0.3s, box-shadow 0.3s' }} onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 5px 15px rgba(178,80,255,0.2)'; }} onMouseLeave={(e) => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none'; }}>
                {/* Glowing dot icon */}
                <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--accent-purple)', boxShadow: '0 0 8px var(--accent-purple)' }}></div>
                <span style={{ color: 'var(--text-main)', fontSize: '0.95rem', fontWeight: '500' }}>{sol}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Vision Section */}
        <div className="glass-card animate-fade-in delay-400" style={{ position: 'relative', overflow: 'hidden', padding: '4rem 3rem', display: 'flex', flexDirection: 'column', alignItems: 'center', background: 'linear-gradient(135deg, rgba(20,20,25,0.9) 0%, rgba(30,20,40,0.9) 100%)' }}>
          {/* Background Glow */}
          <div style={{ position: 'absolute', top: '-50%', right: '-10%', width: '500px', height: '500px', background: 'radial-gradient(circle, rgba(178,80,255,0.1) 0%, rgba(0,0,0,0) 70%)', zIndex: 0 }}></div>
          
          <div style={{ position: 'relative', zIndex: 1, width: '100%', maxWidth: '800px' }}>
            <h2 style={{ fontSize: '2.5rem', marginBottom: '2rem', textAlign: 'center' }}>
              My <span className="gradient-text">Vision</span>
            </h2>
            
            <p style={{ fontSize: '1.2rem', color: 'var(--text-main)', marginBottom: '2.5rem', textAlign: 'center', lineHeight: '1.8', fontStyle: 'italic', fontWeight: '300' }}>
              "I believe in AI's power to transform industries and unlock smarter, autonomous systems."
            </p>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {visionPoints.map((point, idx) => (
                <div key={idx} style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start', background: 'rgba(255,255,255,0.03)', padding: '1.5rem', borderRadius: '12px', borderLeft: '4px solid var(--accent-cyan)' }}>
                  <div style={{ background: 'rgba(0,255,255,0.1)', color: 'var(--accent-cyan)', width: '30px', height: '30px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: '2px' }}>
                     <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                  </div>
                  <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', lineHeight: '1.6', margin: 0 }}>
                    {point}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
        
      </div>
    </section>
  );
};

export default Solutions;
