import React from "react";
import "../../assets/styles/GirlShocked.css";
import shockedGirl from "../../assets/images/girl.webp"; 


const GirlShocked = () => {
  return (
    <section className="wait-section">
      <div className="wait-content">
        <div className="wait-text">
          <h2 className="font-extra-bold">While You Wait for the Results</h2>
          <h4 className="font-extra-bold">(and chew your nails off)</h4>

          <div className="wait-card font-regular">
            Tune into live webinars with startup founders and industry pros
            who’ve been there, done that, and messed up so you don’t have to.
          </div>

          <div className="wait-card font-regular">
            Plus – binge our podcasts for insider hacks, startup goss, and that
            midweek motivation you didn’t know you needed.
          </div>

          <div className="wait-card font-regular">
            And yeah… this is just the beginning. Because once you’re in – the
            list of what you can learn (and win) just keeps going.
          </div>
        </div>

        <div className="wait-image">
          <img src={shockedGirl} alt="Shocked student" />
        </div>
      </div>
    </section>
  );
};

export default GirlShocked;
