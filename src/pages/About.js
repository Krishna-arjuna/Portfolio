import React from 'react';
import '../styles/About.css';

const About = () => {
  const skills = [
    'C++', 'JavaScript', 'Go', 'Node.js', 'React.js',
    'MongoDB', 'Next.js', 'Git','Python', 'Java',
    'Tailwind CSS','Rust'
  ];

  const tools = ['Git', 'Google Chrome', 'VS Code', 'Eclipse IDE',  'Flutter', 'Linux',];

  return (
    <div className="about-container">
      <div className="about-content">
        <h1 className="about-title">Know Who I'm</h1>
        
        <section className="about-section">
          <h2>About Me</h2>
          <p>
            Hi everyone! I'm Chandan M from Bengaluru.
          </p>
          <p>
           I’m a final-year ECE student who enjoys building real-world solutions using web technologies and IoT systems. I focus on creating clean, practical, and professional interfaces that mirror real industry use cases. I enjoy turning ideas into working products and continuously improving my skills through hands-on projects.
          </p>
          <p>
            Outside of coding, I love engaging in activities that keep me creative and inspired:
          </p>
          <ul className="hobbies-list">
            <li>Playing Games 🎮</li>
            <li>Writing my thoughts 💭</li>
            <li>listening to music and watching movies🎥</li>
          </ul>
          <blockquote className="quote">
            "Strive to build things that make a difference!"
          </blockquote>
        </section>

        <section className="skills-section">
          <h2>Professional Skillset</h2>
          <div className="skills-grid">
            {skills.map((skill, index) => (
              <div key={index} className="skill-item">
                {skill}
              </div>
            ))}
          </div>
        </section>

        <section className="tools-section">
          <h2>Tools I Use</h2>
          <div className="tools-grid">
            {tools.map((tool, index) => (
              <div key={index} className="tool-item">
                {tool}
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;