import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { HashLink } from 'react-router-hash-link';

// Styles
import '../../assets/styles/footer.css'; 

// Logos
import Arise4uLogo from '../../assets/images/arise.png';
import HCLTechLogo from '../../assets/images/hcltech.png';
import CareerShaperLogo from '../../assets/images/career.png';
import PearsonLogo from '../../assets/images/person.png';
import Meitylogo from '../../assets/images/Meitylogo.png';

const Footer = () => {
  const navigate = useNavigate();

  const handleClick = (e) => {
    e.preventDefault();
    navigate('/');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer-container">
      <div className="footer-main-content">

        {/* Logos Section */}
        <div className="footer-logos-wrapper">
          <div className="footer-logos">
            <img src={Arise4uLogo} alt="Arise4u Logo" className="footer-logo" />
            <img src={HCLTechLogo} alt="HCLTech Logo" className="footer-logo" />
            <img src={CareerShaperLogo} alt="Career Shaper Logo" className="footer-logo" />
            <img src={PearsonLogo} alt="Pearson Logo" className="footer-logo" />
            {/* <img src={Meitylogo} alt="Meity Logo" className="footer-logo" /> */}
          </div>
        </div>

        {/* Navigation Section */}
        <nav className="footer-nav">
          <div className="footer-nav-lists">
            <ul className="footer-nav-list">
              <li><Link to="/" className="footer-nav-link" onClick={handleClick}>HOME</Link></li>
              <li><Link to="/about" className="footer-nav-link">ABOUT US</Link></li>
              <li><Link to="/programs" className="footer-nav-link">PROGRAMS</Link></li>
              <li><Link to="/how-to-enroll" className="footer-nav-link">HOW TO ENROLL</Link></li>
              <li><Link to="/faq" className="footer-nav-link">FAQ</Link></li>
              <li><HashLink to='/contactus' className="footer-nav-link">CONTACT US</HashLink></li>
            </ul>
            <ul className="footer-nav-list">
              <li><Link to="/terms-and-conditions" className="footer-nav-link">TERMS AND CONDITIONS</Link></li>
              <li><Link to="/privacy-policy" className="footer-nav-link">PRIVACY POLICY</Link></li>
              <li><Link to="/refund-policy" className="footer-nav-link">REFUND POLICY</Link></li>
            </ul>
          </div>
        </nav>

      </div>

      {/* Copyright */}
      <div className="footer-copyright">
        <article className='font-regular text-center mb-0 txt-white-two'>
          © COPYRIGHT {new Date().getFullYear()}
        </article>
      </div>
    </footer>
  );
};

export default Footer;
