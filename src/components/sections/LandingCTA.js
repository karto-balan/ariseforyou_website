import React from 'react';
import { useNavigate } from 'react-router-dom';
import RightArrow from '../../assets/images/svg/Right arrow.svg';
import '../../assets/styles/header.css';
import '../../assets/styles/landingCTA.css';

const LandingCTA = () => {
  const navigate = useNavigate();


  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth", // smooth scroll
    });
  };

  return (
    <section className="landing-cta-section">
      <div className="landing-cta-container">
        <h2 className="landing-cta-heading">Hurry! Don't Miss The Opportunity</h2>

        <div className="landing-cta-button" onClick={scrollToTop}>
          <p className="mb-0 txt-white font-regular-four txt-size">Enroll Now</p>
          <img src={RightArrow} alt="Right Arrow" className="landing-cta-button-arrow" />
        </div>
      </div>
    </section>
  );
};

export default LandingCTA;
