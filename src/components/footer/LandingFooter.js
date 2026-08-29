import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

// Styles
import '../../assets/styles/LandingFooter.css'; 

const LandingFooter = () => {
  const navigate = useNavigate();

  const handleClick = (e) => {
    e.preventDefault();
    navigate('/');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="landing-footer-container">
      <div className="landing-footer-main-content">

        {/* Navigation Section */}
        <nav className="landing-footer-nav">
          <ul className="landing-footer-nav-list">
            <li><Link to="/terms-and-conditions" className="landing-footer-nav-link">TERMS AND CONDITIONS</Link></li>
            <li><Link to="/privacy-policy" className="landing-footer-nav-link">PRIVACY POLICY</Link></li>
            <li><Link to="/refund-policy" className="landing-footer-nav-link">REFUND POLICY</Link></li>
          </ul>
        </nav>

      </div>

      {/* Copyright */}
      <div className="landing-footer-copyright">
        <p>© COPYRIGHT {new Date().getFullYear()}</p>
      </div>
    </footer>
  );
};

export default LandingFooter;
