import React from 'react';
import '../../assets/styles/ESBCertifiedSection.css';
import backgroundImage from '../../assets/images/circleimage.webp';

const ESBCertifiedSection = () => {
  return (
    <section className="esb-certified-section">
      <div className="esb-certified-overlay">
        <div className="esb-text-box font-bold">
          <h2>Why should you Complete the ESB Course?</h2>
          <div className="esb-help-separator"></div>
          <ul className='font-medium'>
            <li>Prove your understanding of business fundamentals</li>
            <li>Stand out to mentors, investors, and startup communities</li>
            <li>Gain the confidence to plan, pitch, and launch your business idea</li>
            <li>
              Boost your eligibility for entrepreneurship programs like{' '}
              <strong>ARISE FOR YOU™</strong>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default ESBCertifiedSection;
