import React from 'react';
import CardNFT from '../CardNFT/CardNFT';
import "./HeroBanner.css";
import Chips from '../Chips/Chips';

const HeroBanner = () => {
  return (
    <div className='heroBanner__cont'>
      <video autoPlay loop muted className='heroBanner__video'>
        <source src="https://i.imgur.com/gTbaNxP.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      <div className='heroBanner__content'>
        <div className='heroBanner__text'>
          <h1>Get your seasonal cards!</h1>
          <div className='heroBanner__chips'>
            <Chips icon="🃏" text="Awesome cards" type="primary" />
            <Chips icon="📚" text="Fun facts" type="secondary" />
            <Chips icon="🌎" text="Collectibles" type="success" />
          </div>
        </div>
        <CardNFT />
      </div>
    </div>
  );
};

export default HeroBanner;