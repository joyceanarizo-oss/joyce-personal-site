import "./App.css";
import joyceImg from "./assets/joyce.png";

export default function App() {
  const skills = ["HTML", "CSS", "Java", "Basic Programming"];

  return (
    <div className="page-wrapper">
      <header className="site-header">
        <div className="header-inner">
          <div>
            <div className="brand-title">Joyce An Arizo</div>
            <p className="brand-sub">
              EVSU CC • Eastern Visayas State University – Carigara Campus
            </p>
          </div>

          <nav aria-label="Primary Navigation" className="nav-links">
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      <main className="main-content">
        <div className="hero-grid">
          <div className="left-col">
            <div>
              <span className="badge">BSIT-3A Student</span>
              <h1 className="hero-name">Hello, I&apos;m Joyce An C. Arizo</h1>
              <p className="hero-role">BSIT-3A Student • EVSU-CC</p>
            </div>

            <section id="about" className="info-section">
              <h2 className="section-heading">About Me</h2>
              <p className="about-text">
                I am a BSIT-3A student passionate about studying Information
                Technology. I enjoy learning about web development, building
                simple websites, and exploring programming to create practical,
                user-friendly solutions. I am currently focused on strengthening
                my coding skills and preparing for a future career in technology
                while studying at EVSU-CC.
              </p>
            </section>

            <section id="skills" className="info-section">
              <h2 className="section-heading">Skills</h2>
              <div className="skills-list">
                {skills.map((skill) => (
                  <span key={skill} className="skill-pill">
                    {skill}
                  </span>
                ))}
              </div>
            </section>

            <section id="contact" className="info-section">
              <h2 className="section-heading">Contact</h2>
              <div className="contact-info">
                <div>099-608-04693</div>
                
                <div>joycean.arizo@evsu.edu.ph</div>
              </div>
            </section>
          </div>

          <div className="right-col">
            <div className="avatar-circle">
               <img
                src={joyceImg}
               alt="Joyce An C. Arizo"
               className="avatar-img"
/>
            </div>
          </div>
        </div>
      </main>

      <footer className="site-footer">
        <div className="footer-inner">
          © 2026 Joyce An C. Arizo • EVSU-CC — Eastern Visayas State
          University, Carigara Campus
        </div>
      </footer>
    </div>
  );
}