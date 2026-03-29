import React from 'react';
import './ImageCard.css';

const ImageCard = ({ image }) => {
  return (
    <div className="image-card">
      <div className="image-wrapper">
        <img src={image.url} alt={image.title} loading="lazy" />
      </div>
      <div className="card-content">
        <h3 className="card-title">{image.title}</h3>
        <p className="card-description">{image.description}</p>
      </div>
    </div>
  );
};

export default ImageCard;
