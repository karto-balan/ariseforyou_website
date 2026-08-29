import React from 'react';
import '../../assets/styles/howhero.css';
import backgroundImage from '../../assets/images/howhero.webp';

const AriseBanner = () => {
  return (
    <>
      {/* Banner Section */}
      <div className="arise-banner" style={{ backgroundImage: `url(${backgroundImage})` }}>
        <div className="arise-banner-overlay">
          <div className="arise-banner-content">
            <div className="arise-text-section font-bold">
              <h1 className="title">From Now<br />to Next</h1>
              <h2 className="subtitle">ARISE FOR YOU™</h2>
              <p className="description">Journey Starts Here</p>
            </div>
          </div>
        </div>
      </div>

      {/* Welcome Section */}
      <div className="arise-welcome-section font-regular">
        <p className="welcome-text">
          Welcome to ARISE FOR YOU™– a nationwide initiative to discover, develop, and showcase the
          brightest student entrepreneurial minds across India.
        </p>
        <p className="highlight-text">
        Ready to bring your idea to life? Here’s how you can begin your ARISE FOR YOU™ journey in just three steps:
        </p>
      </div>
    </>
  );
};

export default AriseBanner;
