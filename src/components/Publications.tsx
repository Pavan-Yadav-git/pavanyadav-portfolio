import React from 'react';

const Publications = () => {
  const publications = [
    {
      title: "Exploring Next Token Prediction in Theory of Mind (ToM) Tasks",
      subtitle: "Comparative Experiments with GPT-2 and LLaMA-2",
      type: "Research Paper",
      link: "https://arxiv.org/abs/2504.15604"
    },
    {
      title: "Impact of Noise on LLM Performance in Abstraction and Reasoning Corpus (ARC) Tasks",
      subtitle: "Model Temperature Consideration",
      type: "Research Paper",
      link: "https://arxiv.org/abs/2504.15903"
    },
    /*{
      title: "modernbert-doc-cls",
      subtitle: "Production-ready document classification library using ModernBERT (PyPI)",
      type: "Open Source Library",
      link: "https://pypi.org/project/modernbert-doc-cls/"
    }*/
  ];

  return (
    <section id="publications" className="section" style={{ backgroundColor: 'rgba(255,255,255,0.02)' }}>
      <div className="container">
        <h2 className="section-title animate-fade-in delay-100">Publications & <span className="gradient-text">Research</span></h2>

        <div style={{ maxWidth: '900px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {publications.map((pub, idx) => (
            <div key={idx} className={`glass-card animate-fade-in delay-${(idx % 3 + 1) * 100}`} style={{ padding: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
              <div>
                <div className="pill" style={{ marginBottom: '1rem', background: 'rgba(178, 80, 255, 0.1)', color: 'var(--accent-purple)', borderColor: 'rgba(178, 80, 255, 0.2)' }}>
                  {pub.type}
                </div>
                <h3 style={{ fontSize: '1.3rem', color: 'var(--text-main)', marginBottom: '0.5rem' }}>
                  {pub.title}
                </h3>
                <p style={{ color: 'var(--text-muted)' }}>
                  {pub.subtitle}
                </p>
              </div>

              <a href={pub.link} className="glass-card" style={{ padding: '0.75rem 1.5rem', fontSize: '0.9rem', fontWeight: '600', display: 'inline-block', border: '1px solid var(--accent-purple)' }}>
                {pub.type === "Research Paper" ? "Read Paper" : "View on PyPI"}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Publications;
