// src/components/MenuItem.jsx
import React from 'react';
import './menuItem.css'; // optional: separate css file if you want

export default function MenuItem({ name, category, price, description, isVegetarian }) {
  return (
    <div className="menu-card" role="article" aria-label={name}>
      <div className="menu-card-header">
        <h3 className="menu-name">{name}</h3>
        <span className="menu-price">₹{price}</span>
      </div>

      <p className="menu-category">{category}</p>
      <p className="menu-description">{description}</p>

      {isVegetarian ? (
        <span className="veg-badge" aria-hidden="true">Vegetarian</span>
      ) : null}
    </div>
  );
}
