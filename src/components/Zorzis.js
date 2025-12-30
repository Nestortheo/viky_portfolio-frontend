import React from 'react';
import '../styles/ProjectGallery.css'; 

const zorzisImages = [
    '/images/zorzis/main.jpg',
    '/images/zorzis/T-SHIRT_2A.jpg',
    '/images/zorzis/CARD_2.jpg',
    '/images/zorzis/CUP_2C.jpg',
    
    
]

const Zorzis =() => {

    return(
      <div className="project-gallery container mt-5">
        <h1 className="text-center mb-4">Albeta Project</h1>
        <p className="text-center mb-5">A project focused on logo and brand creation by Viki.</p>

        {zorzisImages.map((path, index) => (
        <div key={index} className="image-wrapper mb-1">
          <img src={path}
               alt={`Albeta ${index + 1}`} 
               className="project-image"
          />
        </div>
      ))}

      </div>
    );

  };
  
  export default Zorzis;