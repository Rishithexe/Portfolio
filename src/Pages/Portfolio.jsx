import React, { useState } from 'react'
import "../Styles/Portfolio.css"
import photo from "../assets/photo.jpeg";
import photo2 from "../assets/photo2.jpeg";
import photo3 from "../assets/photo3.jpg";
import photo4 from "../assets/photo4.jpeg";
import photo5 from "../assets/photo5.jpeg";
import photo6 from "../assets/photo6.jpeg";

const projects = [
  { id: 1, title: "Placement Portal", image: photo, category: "TNPC" },
  { id: 2, title: "Recruiters Page", image: photo2, category: "TNPC" },
  { id: 3, title: "Dental Lab UI", image: photo3, category: "Dental Labs" },
  { id: 4, title: "Appointment Manager", image: photo4, category: "App Design" },
  { id: 5, title: "Campus Map", image: photo5, category: "TNPC" },
  { id: 6, title: "Tooth Catalogue", image: photo6, category: "Dental Labs" },
];
const categories = ["All", "TNPC", "Dental Labs", "App Design"];

function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects = activeCategory === "All"
    ? projects
    : projects.filter((project) => project.category === activeCategory);

  return (
    
    <div className="portfolio-page">
      <h2 className="portfolio-heading">My Portfolio</h2>
      <p className="portfolio-subheading">
        Explore some of the projects I've worked on. Each one reflects creativity, problem-solving, and technical skills.
      </p>
      <div className="portfolio-filters">
  {categories.map((category) => (
    <button
      key={category}
      className={`filter-btn ${activeCategory === category ? "active" : ""}`}
      onClick={() => setActiveCategory(category)}
    >
      {category}
    </button>
  ))}
</div>

<div className="portfolio-grid">
  {filteredProjects.map((project) => (
    <div className="project-card" key={project.id}>
      <img src={project.image} alt={project.title} />
      <div className="project-info">
        <h4>{project.title}</h4>
        <span>{project.category}</span>
      </div>
    </div>
  ))}
</div>

    </div>
    
  );
}
export default Portfolio;