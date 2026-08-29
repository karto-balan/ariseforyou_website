import React from 'react';
import '../../assets/styles/ESBHelp.css';

const ESBHelp = () => {
  const features = [
    'Qualify your ARISE FOR YOU™ application',
    'Help you develop a sharper, more high quality pitch',
    'Equip you with the tools to turn ideas into action'
  ];

  return (
    <div className="esb-body-wrapper">
      <section className="esb-container">
        
        {/* "Who is ESB For?" Banner */}
        <div className="esb-for-banner">
          <h2 className="esb-for-title font-bold">Who Is ESB For?</h2>
          <div className="esb-for-separator"></div>
          <p className="esb-for-subtitle font-medium">Students in UG, PG and Diploma Programs in Arts & Science, Engineering, Commerce, Law, Management & Vocational Studies</p>
        </div>

        {/* "How Does ESB Help" Section */}
        <div className="esb-help-section">
          <h2 className="esb-help-title font-bold">
            How Does ESB Help with ARISE FOR YOU<sup className='font-bold tm-symbol'>TM</sup>?
          </h2>
          <div className="esb-help-separator"></div>
          <p className="esb-help-paragraph font-medium">
            ESB is more than just a course; it's proof that you're ready to build and grow a business. Completing ESB can:
          </p>
          <div className="esb-feature-grid">
            {features.map((feature, index) => (
              <div key={index} className="esb-feature-box font-medium">
                {/* Handling the TM symbol within the feature text */}
                {feature.includes('TM') ? (
                  <>
                    {feature.split('TM')[0]}<sup>TM</sup>{feature.split('TM')[1]}
                  </>
                ) : (
                  feature
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ESBHelp;