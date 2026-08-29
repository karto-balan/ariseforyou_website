// HowAriseBusinessChallenge.jsx
import React from "react";
import "../../assets/styles/HowAriseBusinessChallenge.css";
import personImage from "../../assets/images/howside.png";

const HowAriseBusinessChallenge = () => {
  return (
    <div className="howarise_container">
      <div className="howarise_content font-bold">
        <h2 className="howarise_title">Apply to the ARISE FOR YOU™ Business Challenge</h2>
        <p className="howarise_subtitle font-regular">
          Take your idea from classroom to boardroom.
        </p>

        <div className="howarise_step font-regular">
          <span className="howarise_bar"></span>
          <p>
            <strong>Team Formation:</strong> Form a team of 5 – 10 members from your
            college or institution.
          </p>
        </div>

        <div className="howarise_step font-regular">
          <span className="howarise_bar"></span>
          <p>
            <strong>Idea Submission:</strong> Prepare and submit a brief proposal outlining
            your business idea, problem statement, and potential impact.
          </p>
        </div>

        <div className="howarise_step font-regular">
          <span className="howarise_bar"></span>
          <p>
            <strong>Shortlisting:</strong> Multiple rounds of evaluations will determine
            the top submissions, who will move forward to regional pitch rounds, and
            thereafter to the Finale in March.
          </p>
        </div>

        <div className="howarise_step font-regular">
          <span className="howarise_bar"></span>
          <p>
            <strong>Showcase, Mentorship, & Incubation:</strong> Selected students receive
            mentorship, visibility, and a chance to pitch at the national ARISE FOR YOU™
            Finale Event.
          </p>
        </div>

        <p className="howarise_closing font-bold">
          This is your moment to shine – to bring your idea to life and become part of a
          national cohort of future founders.
        </p>
      </div>

      <div className="howarise_image">
        <img src={personImage} alt="Business Challenge" />
      </div>
    </div>
  );
};

export default HowAriseBusinessChallenge;
