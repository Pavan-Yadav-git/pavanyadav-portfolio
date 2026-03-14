import React from 'react';

const Experience = () => {
  const experiences = [
    {
      role: "AI Engineer / Data Scientist",
      company: "Enkefalos Technologies LLP, Mysore",
      date: "Mar 2024 – Present",
      bullets: [
        "Designed, pretrained, fine-tuned, and deployed Generative AI solutions using GPT, Phi-3, Gemini, Claude, and Qwen.",
        "Implemented Advanced RAG and Knowledge Graph-enhanced pipelines to improve LLM accuracy and semantics.",
        "Utilized Model Context Protocol (MCP) to dynamically query databases, integrating live data into LLM workflows.",
        "Fine-tuned YOLOv12 models for real-time object/signature detection tasks.",
        "Applied cutting-edge research in Agentic AI and AGI to enhance system intelligence and adaptability."
      ]
    },
    {
      role: "AI Consultant & SME Manager (Mathematics & Statistics)",
      company: "UpThink Edutech Pvt. Ltd, Pune",
      date: "Sep 2017 – Feb 2024",
      bullets: [
        "Collaborated as an AI Consultant to build a CMS system for delivering guided mathematics solutions online.",
        "Led expert content development and managed the SME team from 2017 to 2022.",
        "Delivered high-quality academic solutions in mathematics, probability, and advanced statistics."
      ]
    }
  ];

  return (
    <section id="experience" className="section" style={{ backgroundColor: 'rgba(255,255,255,0.02)' }}>
      <div className="container">
        <h2 className="section-title animate-fade-in delay-100">Work <span className="gradient-text">Experience</span></h2>
        
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          {experiences.map((exp, idx) => (
            <div key={idx} className={`glass-card animate-fade-in delay-${(idx % 2 + 1) * 100}`} style={{ marginBottom: '2rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                <div>
                  <h3 style={{ fontSize: '1.4rem', color: 'var(--accent-purple)' }}>{exp.role}</h3>
                  <h4 style={{ fontSize: '1.1rem', color: 'var(--text-main)', marginTop: '0.25rem' }}>{exp.company}</h4>
                </div>
                <div className="pill" style={{ border: '1px solid var(--accent-cyan)', alignSelf: 'center' }}>
                  {exp.date}
                </div>
              </div>
              <ul style={{ listStyleType: 'disc', paddingLeft: '1.5rem', color: 'var(--text-muted)' }}>
                {exp.bullets.map((bullet, bIdx) => (
                  <li key={bIdx} style={{ marginBottom: '0.5rem' }}>{bullet}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
