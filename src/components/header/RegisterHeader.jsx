import React from 'react';
import Arise4uBlackLogo from '../../assets/images/logo/arise logo-01 1.svg';
import '../../assets/styles/registerheader.css';
import { useNavigate } from 'react-router-dom';
 
const RegisterHeader = () => {
const navigate = useNavigate();
  return (
    <>
      <nav className="simple-navbarss">
        <div className="navbar-container-header">
          <div className="logo-box-headers">
            <img
              src={Arise4uBlackLogo}
              alt="Arise4u Black Logo"
              className="arise4u-black-logo"
              onClick={() => navigate("/")}
              style={{cursor:'pointer'}}
            />
          </div>
        </div>
      </nav>
      {/* Spacer for fixed navbar */}
      <div className="navbar-spacer"></div>
    </>
  );
};
export default RegisterHeader;
 