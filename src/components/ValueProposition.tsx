import React from 'react';

const ValueProposition = () => {
  const values = [
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>
      ),
      title: "Strategic Problem Solving",
      desc: "I don't just build models; I solve business problems. By aligning AI capabilities with core company objectives, I ensure every technical solution directly impacts the bottom line, whether through cost reduction, efficiency gains, or new revenue streams."
    },
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5Z"/><path d="m2 17 10 5 10-5"/><path d="m2 12 10 5 10-5"/></svg>
      ),
      title: "End-to-End Ownership",
      desc: "From initial data exploration to production deployment and MLOps monitoring. I take full accountability for the lifecycle of AI products, ensuring they are robust, scalable, and actually deliver value to end-users rather than staying as Jupyter notebooks."
    },
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
      ),
      title: "Cross-Functional Leadership",
      desc: "With 6+ years of experience leading teams and bridging the gap between highly technical AI concepts and business stakeholders. I communicate complex ideas clearly, ensuring alignment between engineering, product, and executive teams."
    }
  ];

  return (
    <section id="value" className="section">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h2 className="section-title animate-fade-in delay-100" style={{ marginBottom: '1rem' }}>
            Beyond the <span className="gradient-text">Algorithm</span>
          </h2>
          <p className="animate-fade-in delay-200" style={{ color: 'var(--text-muted)', fontSize: '1.2rem', maxWidth: '800px', margin: '0 auto' }}>
            Bridging the gap between state-of-the-art Artificial Intelligence and real-world business impact.
          </p>
        </div>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
          {values.map((val, idx) => (
            <div key={idx} className={`glass-card animate-fade-in delay-${(idx % 3 + 1) * 100}`} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', padding: '3rem 2rem' }}>
              <div style={{ fontSize: '3rem', marginBottom: '1.5rem', background: 'rgba(178, 80, 255, 0.1)', width: '80px', height: '80px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50%', border: '1px solid rgba(178, 80, 255, 0.2)' }}>
                {val.icon}
              </div>
              <h3 style={{ fontSize: '1.4rem', marginBottom: '1rem', color: 'var(--text-main)' }}>
                {val.title}
              </h3>
              <p style={{ color: 'var(--text-muted)', lineHeight: '1.7' }}>
                {val.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ValueProposition;
