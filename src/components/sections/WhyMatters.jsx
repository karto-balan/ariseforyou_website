import React from 'react';
import '../../assets/styles/StepOne.css';
import arrowIcon from '../../assets/images/ARISE WEBSITE_microsite-19.png';
// import yourImage from '../../assets/images/Horizontal.png'
import yourImage from '../../assets/images/web.svg'
// import vertical from '../../assets/images/Vertical.png'
import vertical from '../../assets/images/mobile.svg'

const WhyMatters = () => {
  return (
       <div className="step-one-container">
      <h2 className="step-title-one-dd font-bold">Why Arise For You <sup style={{
                  fontSize: '0.8em'}}>TM</sup>  Matters</h2>
      <div className="esb-help-separator"></div>
      <div className="step-image-wrapper">
        <img src={yourImage} alt="Step Desktop" className="step-image desktop-only" />
        <img src={vertical} alt="Step Mobile" className="step-image mobile-only" />
      </div>
    </div>
  );
};

export default WhyMatters;
