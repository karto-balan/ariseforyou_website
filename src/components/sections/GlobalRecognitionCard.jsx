import React from 'react';
import '../../assets/styles/GlobalRecognitionCard.css'; 
import global from '../../assets/images/global.webp'

const RecognizedGlobally = () => {
  return (
    <div className="rg-body-wrapper">
      <section className="rg-container">
        {/* Top Section: Text & Image */}
        <div className="rg-top-section">
          <div className="rg-text-content">
            <h2 className="rg-heading font-bold">Recognized Globally</h2>
             <div className="esb-help-separator"></div>
            <p className="rg-paragraph font-medium">
              The ESB course is backed by Certiport (a Pearson VUE business) and
              aligned with industry specific standards. It's valued by educators, employers, and
              startup communities around the world.
            </p>
          </div>
          <div className="rg-image-content">
            <img src={global} alt="Woman working on a laptop in a futuristic city" />
          </div>
        </div>

        {/* Bottom Section: Call to Action */}
        <div className="rg-bottom-section">
          <button className="rg-next-steps-btn font-medium">Next Steps</button>
          <div className="rg-cta-box">
            <span className="rg-cta-text font-medium">Think you have a <br></br> game-changing business idea?</span>
            
            <div className="rg-vertical-divider"></div>
            <span className="rg-cta-text font-medium">Get certified, get equipped, and <br></br> get ready to rise.</span>
          </div>
        </div>
      </section>
    </div>
  );
};

export default RecognizedGlobally;
