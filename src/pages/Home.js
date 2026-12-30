import React from 'react';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import '../styles/Home.css';

const Home = () => {
  return (
    <div className="home-container">
      

    
      {/* Hero Section */}
      <section className="space-background">
        <div className="hero-content">
          <p className="hero-greeting">Bengaluru, India</p>
          <h1 className="hero-name">Chandan M</h1>
          <h2 className="hero-title">Backend Developer</h2>
          <p className="hero-description">
            I build REST APIs with Python, FastAPI and Node.js. My projects include a college chatbot that runs locally and a subscription tracker that schedules renewal emails.
            <br /><br />
            I’m a 2026 engineering graduate and former Infosys Springboard intern. I’m available immediately for backend and full-stack roles.
          </p>
          <div className="find-me-section">
            <h3 className="find-me-title">Find Me On</h3>
            <p className="find-me-subtitle">Feel free to connect with me</p>
            
            <div className="social-links">
              <a href="https://github.com/Krishna-arjuna" target="_blank" rel="noopener noreferrer" className="social-link">
                <FaGithub className="social-icon" />
                <span>GitHub</span>
              </a>
              
              <a href="https://www.linkedin.com/in/chandan-chandu-8a085a207/" target="_blank" rel="noopener noreferrer" className="social-link">
                <FaLinkedin className="social-icon" />
                <span>LinkedIn</span>
              </a>

              <a href="mailto:chandanchandugowdru@gmail.com" className="social-link">
                <FaEnvelope className="social-icon" />
                <span>Email</span>
              </a>
            </div>
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <p className="footer-text">
            Designed and Developed by Chandan M <br />
            © 2026 Chandan M
          </p>
          <div className="footer-social">
            <a href="https://github.com/Krishna-arjuna" target="_blank" rel="noopener noreferrer" className="footer-social-link">
              <FaGithub />
            </a>
            <a href="https://www.linkedin.com/in/chandan-chandu-8a085a207/" target="_blank" rel="noopener noreferrer" className="footer-social-link">
              <FaLinkedin />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
