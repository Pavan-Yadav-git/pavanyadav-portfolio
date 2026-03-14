import React from 'react';

const Projects = () => {
  const projects = [
    {
      title: "Domain-Specific Chatbot using open-source models",
      tech: ["Qwen", "Phi", "SageMaker", "PostgreSQL"],
      desc: "Fine-tuned models on Health Care datasets with memory and guardrails for ethical responses, deployed on AWS SageMaker."
    },
    {
      title: "Invoice Classification using Claude Sonnet 3.5v2",
      tech: ["Claude v3.5", "YOLOv11"],
      desc: "Processed multi-category invoices for field extraction and trained YOLOv11 detectors for stamps/signatures to enable automated approval."
    },
    {
      title: "Invoice Data Extraction via Gemini 2.5 Flash",
      tech: ["Gemini 2.5 Flash", "Async API"],
      desc: "Extracted rich fields from 80,000+ invoices using chain-of-thought prompting. Achieved 98% data extraction accuracy."
    },
    {
      title: "Insurance Domain Chatbot with Database Integration",
      tech: ["Open source intelligent  model", "MCP", "Translation APIs"],
      desc: "Built a multilingual, domain-aware agent dynamically retrieving policies and customer data directly via Model Context Protocol (MCP)."
    },
    {
      title: "Document Classification pipeline via GPT-3.5",
      tech: ["GPT-3.5", "LangChain", "Azure"],
      desc: "Developed an E2E LangChain pipeline combining fine-tuning and retrieval to classify and summarize massive document repositories on Azure."
    },
    {
      title: "KannadaGPT LM: Pretraining, DPO, Deployment",
      tech: ["PyTorch", "HuggingFace", "DPO"],
      desc: "Pretrained a foundation model on Kannada text for 8 epochs, aligned via Direct Preference Optimization (DPO), and served on SageMaker."
    }
  ];

  return (
    <section id="projects" className="section">
      <div className="container">
        <h2 className="section-title animate-fade-in delay-100">Featured <span className="gradient-text">Projects</span></h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
          {projects.map((proj, idx) => (
            <div key={idx} className={`glass-card animate-fade-in delay-${(idx % 3 + 1) * 100}`} style={{ display: 'flex', flexDirection: 'column' }}>
              <h3 style={{ fontSize: '1.3rem', marginBottom: '1rem', color: 'var(--text-main)', minHeight: '3.5rem' }}>
                {proj.title}
              </h3>
              <div style={{ marginBottom: '1rem' }}>
                {proj.tech.map((t, tIdx) => (
                  <span key={tIdx} className="pill" style={{ background: 'rgba(178, 80, 255, 0.1)', color: 'var(--accent-purple)', borderColor: 'rgba(178, 80, 255, 0.2)' }}>
                    {t}
                  </span>
                ))}
              </div>
              <p style={{ color: 'var(--text-muted)', flexGrow: 1 }}>
                {proj.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
