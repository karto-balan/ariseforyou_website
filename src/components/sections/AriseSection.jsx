import React from 'react';
import teamImage from '../../assets/images/group.webp';
import '../../assets/styles/AriseSection.css';

const AriseSection = () => {
  return (
    <section className="arisewhy_section">
      <div className="arisewhy_content">
        {/* Left: Image */}
        <div className="arisewhy_image">
          <img src={teamImage} alt="Team celebrating" />
        </div>

        {/* Right: Text Content */}
        <div className="arisewhy_text font-regular">
          <h2 className="arisewhy_title">Why ARISE FOR YOU™ Matters</h2>
          <div className="arisewhy_underline font-medium"></div>
          <p>
            India is on the brink of a new entrepreneurial era – and students are its future
            founders. Yet, many young innovators never get the chance to test their ideas or build
            their ventures. <strong>ARISE FOR YOU™</strong> bridges that gap by combining learning
            with action, and potential with possibility.
          </p>
          <p>
            We believe entrepreneurship isn't limited by age or background. It's powered by vision,
            curiosity, and courage. And those are traits we find in classrooms, hostels, and college
            corridors across the country.
          </p>
        </div>
      </div>
    </section>
  );
};

export default AriseSection;
