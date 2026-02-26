import './About.css';
import Prism from './Prism';

function About({ onBack }) {

  const handleHome = (e) => {
    e.preventDefault();
    if (onBack) return onBack();
    window.location.href = '/';
  };

  const handleFeatures = (e) => {
    e.preventDefault();
    const el = document.getElementById('features');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleAboutNav = (e) => {
    e.preventDefault();
    const el = document.getElementById('about');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleContactNav = (e) => {
    e.preventDefault();
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      {/* Background */}
      <div style={{ width: '100%', height: '100vh', position: 'fixed', top: 0, left: 0, zIndex: -1 }}>
        <Prism
          animationType="rotate"
          timeScale={0.5}
          height={3.5}
          baseWidth={5.5}
          scale={3.6}
          hueShift={0}
          colorFrequency={1}
          noise={0}
          glow={1}
        />
      </div>
<div className="nav-bar">
      <nav style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '13px 40px',
        background: "radial-gradient(120% 180% at 30% 20%, #00000059, #00000014 40%, #ffffff05 70%), linear-gradient(135deg, #0000002e, #ffffff0a)",
        backdropFilter: "blur(28px) saturate(190%)",
        WebkitBackdropFilter: "blur(28px) saturate(190%)",
        border: "1px solid rgba(255, 255, 255, .28)",
        boxShadow:
          "0 20px 40px #00000059, inset 0 1px 1px #ffffff73, inset 0 -6px 12px #ffffff14",
        borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
        position: 'relative',
        zIndex: -1,
        borderRadius: '57px',
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          fontSize: '24px',
          fontWeight: '600',
          color: 'white'
        }}>
          <span>QuietSOS</span>
        </div>
        <div style={{
          display: 'flex',
          gap: '30px',
          color: 'white',
          fontSize: '16px',
          fontWeight: '500'
        }}>
          <a href="#" onClick={handleHome} style={{ color: 'inherit', textDecoration: 'none', cursor: 'pointer' }}>Home</a>
          <a href="#features" onClick={handleFeatures} style={{ color: 'inherit', textDecoration: 'none', cursor: 'pointer' }}>Features</a>
          <a href="#about" onClick={handleAboutNav} style={{ color: 'inherit', textDecoration: 'none', cursor: 'pointer' }}>About</a>
          <a href="#contact" onClick={handleContactNav} style={{ color: 'inherit', textDecoration: 'none', cursor: 'pointer' }}>Contact</a>
        </div>
      </nav>
    </div>
<div className="body1">
      {/* Features Section */}
      <section className="features" id="features">
        <div className="container">
          <h2>Why Choose QuietSOS?</h2>

          <div className="feature-grid">
            <div className="feature">
              <h3>Instant Alerts</h3>
              <p>
                QuietSOS quickly notifies responders the moment someone
                collapses, helping reduce response time and prevent serious
                outcomes.
              </p>
            </div>
            <div className="feature">
              <h3>Unseen Protection</h3>
              <p>
                It constantly watches quiet or empty areas where people may fall
                or faint without anyone noticing.
              </p>
            </div>
            <div className="feature">
              <h3>No Supervision</h3>
              <p>
                The system works automatically without needing someone to
                monitor cameras or the environment.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Tests Section */}
      <section className="tests" id="tests">
        <div className="container">
          <h2>Available Features</h2>

          <div className="test-grid">
            <div className="test-card">
              <h3>Real-Time Monitoring</h3>
              <p>
                Continuously observes live camera feeds to track people and
                detect unusual movements or posture changes.
              </p>
            </div>
            <div className="test-card">
              <h3>Incident Playback</h3>
              <p>
                Allows users to review recorded clips of detected incidents for
                verification and quick decision-making.
              </p>
            </div>
            <div className="test-card">
              <h3>Fall History Log</h3>
              <p>
                Stores all past incidents with time, location, confidence level,
                and status for easy tracking and analysis.
              </p>
            </div>
            <div className="test-card">
              <h3>Multi-Camera Support</h3>
              <p>
                Monitors multiple locations at once and keeps individual
                tracking for each person across cameras.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="about" id="about">
        <div className="container">
          <div className="card about-card">
            <h2>About QuietSOS</h2>
            <p>
              QuietSOS is an intelligent safety system that identifies silent
              medical emergencies in places like offices, libraries, and hallways
              where people may collapse without anyone noticing. It continuously
              observes these areas through existing cameras and analyzes human
              posture to detect events such as falls, fainting, or sudden
              immobility. When an emergency is recognized, the system immediately
              saves a short video clip, records the details, and sends a silent
              alert to nearby responders so help can reach the person quickly. By
              operating automatically and without the need for human supervision,
              QuietSOS reduces unnoticed accidents, speeds up response time, and
              provides a constant layer of protection for everyone in the
              environment.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact" id="contact">
        <div className="container">
          <h2>Contact Us</h2>

          <form id="contactForm">
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input type="text" id="name" required />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input type="email" id="email" required />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea id="message" required></textarea>
            </div>

            <button type="submit" className="cta-button">
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer>
        <div className="container">
          <p>&copy; 2025 QuietSOS. All rights reserved.</p>
        </div>
      </footer>
    </div>
    </>

  );
}

export default About;