import React from 'react';
import './Card.css';

const Card = ({ title, description, image }) => {
  const handleAlert = () => {
    alert(title);
  };

  return (
    <div className="card-item">
      <img src={image} alt={title} className="card-img" />
      <div className="card-body">
        <h2 className="card-title">{title}</h2>
        <p className="card-text">{description}</p>
        <button className="card-button" onClick={handleAlert}>
          Дізнатися більше
        </button>
      </div>
    </div>
  );
};

export default Card;