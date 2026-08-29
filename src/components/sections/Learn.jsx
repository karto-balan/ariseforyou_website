import React from 'react';
import '../../assets/styles/Learn.css';

const WhatYouWillLearn = () => {
  const learningAreas = [
    'Entrepreneurship basics',
    'Recognizing opportunity and creating business plans',
    'Understanding business operations',
    'Marketing, sales, and customer relationship management',
    'Financial literacy and budgeting',
  ];

  return (
    <div className="wyl-body-wrapper">
      <section className="wyl-container">

        {/* Main Content */}
        <div className="wyl-content">
          <h2 className="wyl-title font-bold">What Will You Learn?</h2>
          <div className="wyl-separator"></div>
          <p className="wyl-subtitle font-medium">
            You'll build practical knowledge in key areas such as:
          </p>

          <div className="wyl-grid font-medium">
            {learningAreas.map((area, index) => (
              <div
                key={index}
                className={`wyl-grid-item ${index === 2 ? 'wyl-highlighted' : ''}`}
              >
                {area}
              </div>
            ))}
          </div>

          <p className="wyl-footer-text font-medium">
            This knowledge aligns perfectly with what the ARISE FOR YOU<sup>TM</sup> program looks for in participants
          </p>
        </div>
      </section>
    </div>
  );
};

export default WhatYouWillLearn;