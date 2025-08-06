import React from 'react';
import '../styles/Resume.css';

function Resume() {
  return (
    <div className="resume-page">
      <h1 className="name">RISHITH</h1>
      <p className="location">Nizamabad,Telangana</p>
      <p className="contact">
        📞 +91 9876543210 | 📧 rishith7@gmail.com |{" "}
        <a href="portfolio-url" target="_blank" rel="noopener noreferrer">Portfolio</a> |{" "}
        <a href="https://in.linkedin.com/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
      </p>

      <section>
        <h2>Objectives</h2>
        <p>Designed and developed responsive web applications using React.js, improving load time and user experience by 30%.

          Collaborated in an Agile team to deliver production-ready features, ensuring code quality with Git, Jest, and CI/CD tools.

</p>
      </section>


      <section>
  <h2>Education</h2>
  <ul>
    <li><strong>B.Tech - AI/ML</strong> | MRUH | 2024–2028 | CGPA: 9.0</li>
    <li><strong>Intermediate</strong> | Impulse | 2022–2024 | CGPA: 9.7</li>
    <li><strong>SSC</strong> | Vidya Dichpally | 2015–2016 | CGPA: 9.3</li>
  </ul>
</section>


<section>
  <h2>Technical Skills</h2>
  <ul>
    <li><strong>Languages:</strong> C, MySQL, JavaScript</li>
    <li><strong>Frameworks & Tech:</strong> HTML, CSS, JQuery, Bootstrap</li>
    <li><strong>Tools:</strong> Git, VS Code, Canva</li>
    <li><strong>Others:</strong> DBMS, Communication, Leadership, Teamwork</li>
  </ul>
</section>
<section>
  <h2>Projects</h2>
  <div class="project">
    <h3>🦷 Real-Time Dental Labs Automation Software</h3>
    <p>Role: Frontend Developer | Mar 2022 – July 2022</p>
    <ul>
      <li>Developed a web app to manage dental business operations efficiently.</li>
      <li><strong>Tech Stack:</strong> HTML, CSS, JS, jQuery, Bootstrap</li>
    </ul>
  </div>
</section>

    </div>
  );
}

export default Resume;
