import React from 'react'
import "../Styles/Skills.css"

const skillsData = [
  { name: 'HTML', percentage: 90 },
  { name: 'CSS', percentage: 85 },
  { name: 'JavaScript', percentage: 80 },
  { name: 'React.js', percentage: 75 },
  { name: 'Node.js', percentage: 70 },
  { name: 'MongoDB', percentage: 65 },
  { name: 'MySQL', percentage: 60 },
  { name: 'Python', percentage: 60 },
  { name: 'C++', percentage: 75 },
  { name: 'Git & GitHub', percentage: 50 },
];
function Skills() {
  return (
  
  <div className="skills-container">
    <h2 className="skills-title">My Skills</h2>
    <p className="skills-intro">
      Below are the technologies and tools I'm proficient in,
      along with an estimate of my confidence in each.
    </p>
    <div className="skills-list">
      {skillsData.map((skill, index) => (
        <div className="skill-item" key={index}>
          <div className="skill-header">
            <span>{skill.name}</span>
            <span>{skill.percentage}%</span>
          </div>
          <div className="skill-bar">
            <div
              className="skill-fill"
              style={{ width: `${skill.percentage}%` }}
            ></div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

  
}

export default Skills