// src/components/ProjectGallery.js
import React, { useState } from 'react';
import '../styles/ProjectGallery.css';

const ProjectGallery = ({ title, description, images }) => {
  const [selectedImage, setSelectedImage] = useState(null);

  const openImage = (image) => setSelectedImage(image);
  const closeImage = () => setSelectedImage(null);

  return (
    <div className="project-gallery container mt-5">
      <h1 className="text-center mb-4">{title}</h1>
      <p className="text-center mb-5">{description}</p>

      <div className="vertical-stack no-gap">
        {images.map((img, i) => (
          <div key={i} className="image-wrapper">
            <img
              src={img}
              alt={`${title} ${i + 1}`}
              className="project-image"
              onClick={() => openImage(img)}
              style={{ cursor: 'pointer' }}
            />
          </div>
        ))}
      </div>

      {/* Lightbox Overlay */}
      {selectedImage && (
        <div className="lightbox" onClick={closeImage}>
          <div className="lightbox-content">
            <button className="close-btn" onClick={closeImage}>×</button>
            <img src={selectedImage} alt="Zoomed" />
          </div>
        </div>
      )}
    </div>
  );
};

export default ProjectGallery;
