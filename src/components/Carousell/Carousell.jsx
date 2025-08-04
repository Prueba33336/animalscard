import React from 'react';
import "./Carousell.css";

const Carousell = () => {
  return (
    <div className="carousell_content"> 
      <div className='carrousell_contentSobres'>
        <div className='carousell_text'>
          <h1>Purchase and open your collectible packs</h1>
          <p>Click here to get your packs with collectible cards.</p>
          <div className="carousell_button_container">  
            <button>BUY</button>  
            <img style={{width: "50px"}} src="https://i.imgur.com/oB1x9di.png" alt="Pack icon" />
          </div>
        </div>
        <div className='carousell_imgsSobres'>
          <img src="https://i.imgur.com/lBawmhv.png" alt="Collectible pack" />
        </div>
      </div>
      <div className='carrousell_contentSobres'>
        <div className='carousell_video'>
       video
        </div>
      </div>
      <div className='carrousell_contentSobres2'>
        <div className='carousell_text'>
          <h1>Verify that your pack is authentic</h1>
          <p>Our technology will validate that the obtained cards are completely original.</p>
          <button>Check your pack</button>
        </div>
        <div className='carousell_imgsSobres'>
          <img src="https://i.imgur.com/ZxkWpFY.png" alt="Authentic pack" />
        </div>
      </div>
    </div>
  );
};

export default Carousell;