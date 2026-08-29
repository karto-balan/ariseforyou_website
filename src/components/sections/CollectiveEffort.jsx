import React from 'react';
import '../../assets/styles/CollectiveEffort.css';
import backgroundImage from '../../assets/images/collectiveeffort.webp'; // Replace with correct path
import BlackBorderImage from '../../assets/images/ARISE WEBSITE_microsite-21.png';
const CollectiveEffort = () => {
  return (
    <>
    <div className='black-border-img-box-two'>
        <img src={BlackBorderImage} alt='Black Border Image' />
      </div>
    <section
      className="collective-effort-section"
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      <div className="effort-box font-regular">
        <h2>A Collective Effort</h2>
        <div className="effort-underline font-medium"></div>
        <p>
          <strong>ARISE FOR YOU™</strong> is backed by leading minds from academia and industry who believe in nurturing
          talent from the ground up. Our initiative is not just competitive – it’s a mission to democratize entrepreneurship
          and redefine who gets to lead.
        </p>
        <p>
          Together, we’re building a stronger, more self-reliant India – one student entrepreneur at a time.
        </p>
        <p><strong>Welcome to ARISE FOR YOU™</strong></p>
      </div>
    </section>
    <div className='black-border-img-box-two'>
        <img src={BlackBorderImage} alt='Black Border Image' />
      </div>
    </>
  );
};

export default CollectiveEffort;
