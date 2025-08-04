import React from 'react';
import './Chips.css';

const Chips  = ({ icon, text, type = 'default' }) => {
  return (
    <div className={`chip ${type}`}>
      <span className="icon">{icon}</span>
      <span className="text">{text}</span>
    </div>
  );
};

export default Chips;