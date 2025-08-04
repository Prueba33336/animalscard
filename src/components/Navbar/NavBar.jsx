"use client"
import React, { useState } from 'react';
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className="navbar">
      <div className="logo"><img src="https://i.imgur.com/JbmraWq.png" alt="" /></div>
      <button className="menu-toggle" onClick={toggleMenu}>≡</button>
      <ul className={`nav-links ${isOpen ? 'active' : ''}`}>
        <li><a href="#features">Features</a></li>
        <li><a href="#customers">Customers</a></li>
        <li><a href="#integrations">Integrations</a></li>
      </ul>
      <button className="sign-up">Sign Up</button>
    </nav>
  );
};

export default Navbar;