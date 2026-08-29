import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Arise4uBlackLogo from '../../assets/images/logo/arise logo-01 1.svg';

import LandingPowerHCLTechLogo from '../../assets/images/Hcl.svg';
import LandingPowerCareerShaperLogo from '../../assets/images/career.svg';
import LandingPowerPearsonLogo from '../../assets/images/pearson.svg';
import LandingPowerMeitylogo from '../../assets/images/meity.svg';

import '../../assets/styles/LandingHeader.css';

const LandingHeader = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);

    if (isMenuOpen) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';

    return () => {
      window.removeEventListener('scroll', handleScroll);
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  return (
    <>
      <nav className={`landing-header-navbar ${isScrolled ? 'landing-header-scrolled' : ''}`}>
        <div className="landing-header-container">
          <div className="landing-header-logo">
            <Link to="#">
              <img src={Arise4uBlackLogo} alt="Arise4u Logo" className="landing-header-logo-img" />
            </Link>
          </div>

          <button
            className={`landing-header-toggler ${isMenuOpen ? 'open' : ''}`}
            onClick={toggleMenu}
            aria-label="Toggle navigation"
          >
            <span className="landing-header-toggler-icon">
              <span className="landing-header-bar"></span>
              <span className="landing-header-bar"></span>
              <span className="landing-header-bar"></span>
            </span>
          </button>

          <div className={`landing-header-nav-box ${isMenuOpen ? 'landing-header-show' : ''}`}>
            <ul className="landing-header-nav">
              <li><img src={LandingPowerHCLTechLogo} alt="HCLTech Logo" /></li>
              <li><img src={LandingPowerCareerShaperLogo} alt="CareerShaper Logo" /></li>
              <li><img src={LandingPowerPearsonLogo} alt="Pearson Logo" /></li>
              <li><img src={LandingPowerMeitylogo} alt="Meity Logo" /></li>
            </ul>
          </div>
        </div>
      </nav>
      <div className="landing-header-spacer"></div>
    </>
  );
};

export default LandingHeader;
