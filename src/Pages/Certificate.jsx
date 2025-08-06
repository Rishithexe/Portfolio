import React from 'react'
import "../Styles/Certificate.css"
import photo from "../assets/photo.jpeg";
import photo2 from "../assets/photo2.jpeg";
import photo3 from "../assets/photo3.jpg";
import photo4 from "../assets/photo4.jpeg";
const certificateData = [
  { id: 1, title: "ReactJS Complete Course - Infosys", image: photo  },
  { id: 2, title: "Full Stack Bootcamp - Udemy", image: photo2 },
  { id: 3, title: "Generative AI Workshop - RGUKT", image: photo3 },
  { id: 4, title: "IR4.0 Foundation - TechSaksham", image: photo4 },
];

  function Certificate() {
  return (
    <div className="certificates-container">
      <h2 className="certificates-title">My Certificates</h2>
      <p className="certificates-subtext">
        Here are some of the certificates I've earned through workshops, online courses, and hands-on trainings.
      </p>

      <div className="certificates-grid">
        {certificateData.map((cert) => (
          <div key={cert.id} className="certificate-card">
            <img src={cert.image} alt={cert.title} />
            <h4>{cert.title}</h4>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Certificate;