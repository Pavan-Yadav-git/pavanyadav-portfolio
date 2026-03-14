import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Publications from "@/components/Publications";
import ValueProposition from "@/components/ValueProposition";
import Solutions from "@/components/Solutions";

export default function Home() {
  return (
    <>
      <nav style={{ position: 'fixed', top: 0, width: '100%', padding: '1.5rem', background: 'rgba(10,10,10,0.8)', backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)', zIndex: 50, borderBottom: '1px solid var(--card-border)' }}>
        <div className="container" style={{ display: 'flex', justifyItems: 'center', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontWeight: '700', fontSize: '1.2rem', fontFamily: 'Outfit, sans-serif' }}>
            Pavan<span className="gradient-text">Yadav</span>
          </div>
          <div style={{ display: 'flex', gap: '2rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
            <a href="#about" style={{ transition: 'color 0.3s' }}>About</a>
            <a href="#solutions" style={{ transition: 'color 0.3s' }}>Solutions</a>
            <a href="#skills" style={{ transition: 'color 0.3s' }}>Skills</a>
            <a href="#experience" style={{ transition: 'color 0.3s' }}>Experience</a>
            <a href="#projects" style={{ transition: 'color 0.3s' }}>Projects</a>
            <a href="#publications" style={{ transition: 'color 0.3s' }}>Publications</a>
          </div>
        </div>
      </nav>
      
      <main style={{ paddingTop: '5rem' }}>
        <Hero />
        <ValueProposition />
        <Solutions />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Publications />
      </main>

      <footer id="contact" style={{ padding: '4rem 0', borderTop: '1px solid var(--card-border)', background: 'rgba(255,255,255,0.01)' }}>
        <div className="container">
          <h2 style={{ fontSize: '2rem', textAlign: 'center', marginBottom: '2rem' }}>Get In <span className="gradient-text">Touch</span></h2>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', flexWrap: 'wrap', marginBottom: '3rem' }}>
            <a href="mailto:yadavpavankrr@gmail.com" className="glass-card" style={{ padding: '1rem 2rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <span style={{ fontSize: '1.5rem' }}>✉️</span>
              <div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Email</div>
                <div style={{ fontWeight: '500' }}>yadavpavankrr@gmail.com</div>
              </div>
            </a>
            <a href="tel:+919923898286" className="glass-card" style={{ padding: '1rem 2rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <span style={{ fontSize: '1.5rem' }}>📱</span>
              <div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Phone</div>
                <div style={{ fontWeight: '500' }}>+91-9923898286</div>
              </div>
            </a>
            <a href="https://linkedin.com/in/pavan-yadav-491b05352" target="_blank" rel="noreferrer" className="glass-card" style={{ padding: '1rem 2rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '24px', height: '24px' }}>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="24" height="24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
              </span>
              <div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>LinkedIn</div>
                <div style={{ fontWeight: '500' }}>Pavan Yadav</div>
              </div>
            </a>
          </div>
          
          <div style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '2rem', paddingTop: '2rem', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
            <p>© {new Date().getFullYear()} Pavan Yadav. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </>
  );
}
