import React from 'react';
import Card from '../Card/Card';
import './CardList.css';

const CardList = ({ cards }) => {
  return (
    <div className="card-list-container">
      {cards.map((item) => (
        <Card 
          key={item.id} 
          title={item.title} 
          description={item.description} 
          image={item.image} 
        />
      ))}
    </div>
  );
};

export default CardList;