import React from 'react';
import './CardNFT.css';
import Image from 'next/image';

const CardNFT = () => {
  return (
    <div className="card-container">
      <div className="holo-card">
        <div className="holo-frame">
          <img className='holo-cardRarity' src='https://i.imgur.com/6VpBCww.png'></img>
          <img className='holo-framePanda' src="https://i.imgur.com/CMRD2FM.png" alt="NFT" />
          <div className="content">
            <p>PANDA</p>
            <p className="creator">Los pandas pueden trepar árboles desde pequeños.</p>
            <p className="price">22.5 <img style={{width:"15px",height:"15px"}} src="https://i.ibb.co/QvJ992Bz/solana-coin-48203-257-removebg-preview.png" alt="" /></p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CardNFT;