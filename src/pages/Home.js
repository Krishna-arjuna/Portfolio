import React from 'react';
import { Link } from 'react-router-dom';
import { FaGithub, FaLinkedin, FaTwitter, FaInstagram, FaEnvelope } from 'react-icons/fa';
import Typewriter from 'typewriter-effect';
import '../styles/Home.css';

const Home = () => {
  return (
    <div className="home-container">
      {/* Navigation Bar */}
      <nav className="navbar">
        <div className="nav-brand">
          <span className="brand-text">Cg.</span>
        </div>
        <div className="nav-links">
          <Link to="/" className="nav-link active">Home</Link>
          <Link to="/about" className="nav-link">About</Link>
          <Link to="/projects" className="nav-link">Projects</Link>
          <Link to="/resume" className="nav-link">Resume</Link>
        </div>
      </nav>

    
      {/* Hero Section */}
      <section className="space-background">
        <div className="hero-content">
          <h1 className="hero-greeting">Hi There! 👋🏻</h1>
          <h2 className="hero-name">I'M Chandan M Gowda</h2>
          <h3 className="hero-title">
            <Typewriter
              options={{
                strings: ["MERN Stack Developer", "Full Stack Developer", "Blockchain Enthusiast", "Web3 Developer"],
                autoStart: true,
                loop: true,
                delay: 50,
                deleteSpeed: 30,
              }}
            />
          </h3>
<a className="hero-separator">
 let me introduce myself
</a>
          <p className="hero-description">
           Final-year ECE student passionate about web development, IoT, and building real-world solutions. Experienced in developing responsive applications and smart systems, with a strong interest in startups and impactful technology.
            <br /><br />
            I have hands-on experience in web development, working with modern technologies to build responsive, user-friendly applications, along with backend logic and database integration. 
           
          </p>
          
          {/* Find Me On Section */}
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
            Copyright © 2025 Cg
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