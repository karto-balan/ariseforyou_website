import React, { useEffect, useState } from 'react';
import { Link, useLocation  } from 'react-router-dom';
import Arise4uBlackLogo from '../../assets/images/logo/arise logo 95.svg';

import { HashLink } from 'react-router-hash-link';

const LegalPageHeader = () => {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(prev => !prev);

  const isActive = (path) => location.pathname === path;

  useEffect(() => {
    const handleScroll = () => {
    const offset = window.scrollY;
    if (offset > 200) {
        setScrolled(true);
    } else {
        setScrolled(false);
    }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
     <>
      <>
         <div className={`sticky-header d-flex flex-md-row justify-content-between align-items-center ${scrolled ? 'visible-header' : 'hidden-header'}`}>
          <div className='legal-logo-box'>
            <img
              src={Arise4uBlackLogo}
              alt='Arise4u Black Logo'
              className='arise4u-black-logo'
            />
          </div>
          <div className='hamburger-box'>
            <button
              className="hamburger d-md-none"
              onClick={toggleMenu}
              aria-label="Toggle navigation"
            >
              &#9776;
            </button>
            <nav className={`nav-box ${menuOpen ? 'open' : 'close'}`}>
              <ul className='nav'>
                <li><Link to='/refund-policy' className={`nav-link mx-0 mx-md-2 font-extra-bold ${isActive('/home') ? 'txt-red' : 'txt-white'}`} onClick={() => setMenuOpen(false)} >HOME</Link></li>
                <li><HashLink to='/refund-policy' className={`nav-link ms-0 ms-md-2 font-extra-bold ${isActive('/contact-us') ? 'txt-red' : 'txt-white'}`} onClick={() => setMenuOpen(false)} >ENROLL NOW</HashLink></li>
              </ul>
            </nav>
          </div>
        </div>
      </>
    </>
  )

}

export default  LegalPageHeader