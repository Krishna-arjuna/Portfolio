import React from 'react';
import '../styles/Resume.css';

const Resume = () => {
  return (
    <div className="resume-container">
      <div className="resume-content">
        <h1 className="resume-title">Resume</h1>
        
        <div className="resume-header">
          <h1>Chandan M</h1>
          <p>Bengaluru | 6363215528 |
            <a  className="mail" href="mailto:Chandanchandugowdu@gmail.com" > Chandanchandugowdu@gmail.com</a> 
          |<a  className="mail" href="https://your-website.com"> Website</a>
          </p>
          <p><a href="https://github.com/Krishna-arjuna">GitHub</a> |
           <a href="https://www.linkedin.com/in/chandan-chandu-8a085a207/">LinkedIn</a> |</p>
        </div>

        <section className="resume-section">
          <h2>Work Experience</h2>
          
          {/* <div className="experience-item">
            <h3>Software Engineer</h3>
            <p className="company">[Company Name] • [Location]</p>
            <p className="duration">[Start Date] – [Current/Present]</p>
            <ul className="experience-details">
              <li>Built and maintained scalable applications using modern technologies</li>
              <li>Implemented features that improved user experience and system performance</li>
              <li>Collaborated with cross-functional teams to deliver high-quality products</li>
            </ul>
          </div> */}

          <div className="experience-item">
            <h3>Python Intern</h3>
            <p className="company">Infosys • Bengaluru</p>
            <p className="duration">01/09/2025 – 13/12/2025</p>
            <ul className="experience-details">
              <li>Internship - Infosys 
            I worked on a project based on Python where I gained hands-on experience in 
            developing and implementing efficient solutions. I enhanced my skills in coding, 
            debugging, and problem-solving while applying Python for real-world scenarios. The 
            internship also helped me understand industry practices, improve teamwork, and 
            strengthen my software development fundamentals under professional work 
            mentorship </li>
            </ul>
          </div>
        </section>

        <section className="resume-section">
          <h2>Education</h2>
          <div className="education-item">
            <h3>Bachelor of Engineering in Electronics and Communication</h3>
            <p className="institution">Rajrajeswari College of Engineering • Bengaluru</p>
            <p className="duration">2022 – 2026</p>
            <p className="gpa">GPA: 7.6/10</p>
          </div>
        </section>

        <section className="resume-section">
          <h2>Technical Skills</h2>
          <div className="skills-categories">
            <div className="category">
              <h4>Programming Languages</h4>
              <p>C/C++, JavaScript, Rust, Java, Python</p>
            </div>
            <div className="category">
              <h4>Frameworks & Libraries</h4>
              <p>Node.js, React.js, Next.js, Spring Boot, Docker</p>
            </div>
            <div className="category">
              <h4>Databases</h4>
              <p>SQL, MongoDB,Firebase</p>
            </div>
            <div className="category">
              <h4>Tools & Platforms</h4>
              <p>Git, VSCode,</p>
            </div>
          </div>
        </section>

        <div className="download-resume">
          <a href="https://drive.google.com/file/d/1XPOYuVpHXaGcYBpYAypq6362mjYbQyYW/view?usp=drive_link" className="download-btn" download>
            Download Resume (PDF)
          </a>
        </div>
      </div>
    </div>
  );
};

export default Resume;