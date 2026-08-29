import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { HashLink } from 'react-router-hash-link';
import Arise4uBlackLogo from '../../assets/images/logo/arise logo-01 1.svg';
import '../../assets/styles/HeaderTopSection.css';

const StickyNavbar = () => {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const isActive = (path) => location.pathname === path;
  const isHowToEnrollPage = location.pathname === '/how-to-enroll';

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    if (isMenuOpen) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  return (
    <>
      <nav className={`sticky-navbar ${isScrolled ? 'scrolled' : ''}`}>
        <div className="navbar-container">
          <div className="navbar-content">
            {/* Logo */}
            <Link to="/" className="logo-box">
              <img
                src={Arise4uBlackLogo}
                alt="Arise4u Black Logo"
                className="arise4u-black-logo"
              />
            </Link>

            {/* Mobile actions (Mobile button + hamburger wrapper) */}
            <div className="navbar-actions">
              {/* Conditionally render mobile-join-btn outside the menu for mobile ONLY if NOT on /how-to-enroll */}
              {/* Show mobile ENROLL NOW ONLY on /how-to-enroll page */}
              {isHowToEnrollPage && (
                <Link to="/register" className="mobile-join-btn">
                  ENROLL NOW
                </Link>
              )}

              <button
                className="navbar-toggler"
                onClick={toggleMenu}
                aria-label="Toggle navigation"
                aria-expanded={isMenuOpen}
              >
                <span className={`navbar-toggler-icon ${isMenuOpen ? 'open' : ''}`}>
                  <span className="bar"></span>
                  <span className="bar"></span>
                  <span className="bar"></span>
                </span>
              </button>
            </div>

            {/* Nav menu */}
            <div className={`nav-box ${isMenuOpen ? 'show' : ''}`}>
              <ul className="nav">
                <li>
                  <Link
                    to="/"
                    className={`nav-link ${isActive('/') ? 'active' : ''}`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    HOME
                  </Link>
                </li>
                <li>
                  <Link
                    to="/about"
                    className={`nav-link ${isActive('/about') ? 'active' : ''}`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    ABOUT US
                  </Link>
                </li>
                <li>
                  <Link
                    to="/programs"
                    className={`nav-link ${isActive('/programs') ? 'active' : ''}`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    PROGRAMS
                  </Link>
                </li>
                <li>
                  <Link
                    to="/how-to-enroll"
                    className={`nav-link ${isActive('/how-to-enroll') ? 'active' : ''}`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    HOW TO ENROLL
                  </Link>
                </li>
                <li>
                  <Link
                    to="/webinar-blogs"
                    className={`nav-link ${isActive('/webinar-blogs') ? 'active' : ''}`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    WEBINAR AND BLOGS
                  </Link>
                </li>
                <li>
                  <Link
                    to="/eligibility"
                    className={`nav-link ${isActive('/eligibility') ? 'active' : ''}`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    WHO SHOULD ENROLL
                  </Link>
                </li>
                <li>
                  <Link
                    to="/faq"
                    className={`nav-link ${isActive('/faq') ? 'active' : ''}`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    FAQ
                  </Link>
                </li>
                <li>
                  <HashLink
                    to="/contactus"
                    className="nav-link"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    CONTACT US
                  </HashLink>
                </li>

                {/* This is the desktop ENROLL NOW button, and also the one inside the mobile menu */}
                <li className="enroll-btn-li"> {/* Added a wrapper li for styling */}
                  <Link to="/register" className="join-btn" onClick={() => setIsMenuOpen(false)}>
                    ENROLL NOW
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </nav>
      <div className="navbar-spacer"></div>
    </>
  );
};

export default StickyNavbar;