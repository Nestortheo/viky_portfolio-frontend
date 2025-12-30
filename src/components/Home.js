// src/components/Home.js
import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Link } from 'react-router-dom';
import '../styles/Home.css';

const Home = () => {
  const location = useLocation();  // Tracks the current URL

  console.log("Current location object:", location);  // Logs the full location object
  console.log("Current hash value:", location.hash);  // Logs just the hash, e.g., "#contact"

  useEffect(() => {
    const hash = location.hash;
    console.log("useEffect triggered. Hash is:", hash);

    if (hash) {
      const sectionId = hash.substring(1);  // Remove the '#' from the hash
      console.log("Parsed section ID from hash:", sectionId);

      const section = document.getElementById(sectionId);
      if (section) {
        console.log(`Found element with ID '${sectionId}':`, section);

        setTimeout(() => {
          console.log(`Scrolling to section: ${sectionId}`);
          section.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      } else {
        console.warn(`No element found with ID '${sectionId}'`);
      }
    }
  }, [location]);
  const projects = [
    {
      id: 1,
      title: "Albeta",
      description: "Artwork by Viki.",
      imageUrl: "/images/albeta/main.jpg",
      hoverImageUrl: "/images/albeta/main-hover.jpg",
    },
    {
      id: 2,
      title: "Panglobal",
      description: "Another cool project to showcase.",
      imageUrl: "/images/panglobal.jpg",
    },
    {
      id: 3,
      title: "Project-Three",
      description: "Yet another awesome project!",
      imageUrl: "images/paper_cup_7_goodys.jpg",
    },
    {
      id: 4,
      title: "realtography-tshirt",
      description: "Artwork by Viki.",
      imageUrl: "/images/realtography-tshirt.jpg",
    },
    {
      id: 5,
      title: "zorzis-flag",
      description: "Artwork by Viki.",
      imageUrl: "/images/zorzis/main.jpg",
    },
  ];

  return (
    <>
      

      {/* About Section */}
      <section id="about" className="container mt-5">
        <h2>About Me</h2>
        <p>
          This is a brief introduction about yourself. You can mention your skills, background, or anything else you want to showcase here.
        </p>
      </section>

      {/* Portfolio Section */}
      <section id="my-work" className="w-100 m-0 p-0">
        <h2 className="text-center mb-4">My Work</h2>
        <div className="row g-0">
          {projects.map((project) => (
            <div key={project.id} className="col-6">
              <Link to={`/${project.title.toLowerCase()}`} className="image-swap-container">
                <img
                  src={project.imageUrl}
                  className="project-img"
                  alt={project.title}
                />
                {project.hoverImageUrl && (
                  <img
                    src={project.hoverImageUrl}
                    className="project-img hover-img"
                    alt={`${project.title} hover`}
                  />
                )}
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="container mt-5 text-center">
        <h2>Contact</h2>
        <p>Connect with me on social media:</p>
        <div className="d-flex justify-content-center gap-3">
          <a href="https://twitter.com/yourprofile" target="_blank" rel="noopener noreferrer" className="social-icon">
            <i className="fab fa-twitter fa-3x"></i>
          </a>
          <a href="https://linkedin.com/in/yourprofile" target="_blank" rel="noopener noreferrer">
            <i className="fab fa-linkedin fa-2x"></i>
          </a>
          <a href="https://github.com/yourprofile" target="_blank" rel="noopener noreferrer">
            <i className="fab fa-github fa-2x"></i>
          </a>
        </div>
      </section>
    </>
  );
};

export default Home;
