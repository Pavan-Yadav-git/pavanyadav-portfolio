import React from 'react';

const Skills = () => {
  const categories = [
    {
      title: "Generative AI & LLMs",
      skills: ["RAG", "MCP", "GPT", "BERT", "OpenAI APIs", "LangChain", "LangGraph", "CrewAI", "LangFlow"]
    },
    {
      title: "Machine Learning & NLP",
      skills: ["TF-IDF", "Word2Vec", "Regression", "SVM", "XGBoost", "NER", "Text Classification", "Prompt Engineering"]
    },
    {
      title: "Deep Learning & Vision",
      skills: ["PyTorch", "TensorFlow", "Keras", "CNN", "LSTM", "YOLO", "Object Detection"]
    },
    {
      title: "Programming & Frameworks",
      skills: ["Python", "SQL", "Pandas", "NumPy", "Scikit-learn", "Pydantic AI", "FastAPI"]
    },
    {
      title: "Cloud, MLOps & Databases",
      skills: ["AWS SageMaker", "AWS ECR", "Azure ML", "Docker", "PostgreSQL", "MySQL", "Databricks"]
    }
  ];

  return (
    <section id="skills" className="section">
      <div className="container">
        <h2 className="section-title animate-fade-in delay-100">Technical <span className="gradient-text">Skills</span></h2>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          {categories.map((cat, idx) => (
            <div key={idx} className={`glass-card animate-fade-in delay-${(idx % 3 + 1) * 100}`}>
              <h3 style={{ marginBottom: '1.5rem', color: 'var(--text-main)', fontSize: '1.3rem' }}>
                {cat.title}
              </h3>
              <div>
                {cat.skills.map((skill, sIdx) => (
                  <span key={sIdx} className="pill" style={{ background: 'rgba(178, 80, 255, 0.1)', color: 'var(--text-main)', borderColor: 'rgba(178, 80, 255, 0.2)' }}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
