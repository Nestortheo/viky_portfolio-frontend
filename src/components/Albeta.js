// src/components/Albeta.js
import React from 'react';
import ProjectGallery from './ProjectGallery';

const albetaImages = [
  '/images/albeta/main.jpg',
  '/images/albeta/coffee_cup.jpg',
  '/images/albeta/koursan_tel.jpg',
  '/images/albeta/apron.jpg',
  '/images/albeta/paper-bags.jpg',
];

const Albeta = () => {
  return (
    <ProjectGallery
      title="Albeta Project"
      description="A project focused on logo and brand creation by Viki."
      images={albetaImages}
    />
  );
};

export default Albeta;
