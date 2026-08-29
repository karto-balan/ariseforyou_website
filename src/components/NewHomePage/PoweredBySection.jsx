import React from "react";
import "../../assets/styles/PoweredBySection.css";
import punjabboy from "../../assets/images/punjabboy.webp";
import group from "../../assets/images/groupall.webp";
import linepattern from "../../assets/images/linepattern.svg";
import mobileviewpunjab from "../../assets/images/mobileviewpunjab.png";

const PoweredBySection = () => {
  return (
    <section className="arise-section">
      {/* === Top Section === */}
      <div className="arise-top">
        <div className="arise-image-box">
          <img src={punjabboy} alt="student discussion" className="main-image" />
        
        </div>
        <div className="arise-text-box">
          <h2>
            What is <span className="highlight font-extra-bold">ARISE FOR YOU™</span>
          </h2>
          <p  className="font-medium">
            Powered by HCLTech and Pearson, global leaders in technology &
            learning, this initiative puts top-tier industry and education
            behind student innovation. We’re bringing industry, academia, and
            government together, with MeitY Startup Hub as our Innovation
            Ecosystem Partner to offer practical entrepreneurship training, a
            global certification, and hands-on mentorship to turn ideas into
            working solutions.
          </p>
        </div>
      </div>

      {/* === Bottom Section === */}
      <div className="arise-bottom">
        <div className="arise-text2-box">
        
             <h2 className=" font-extra-bold">
           <span className="highlight font-extra-bold"> Who </span> is it for?
          </h2>
          <p className="font-medium">
            Open to all college students – any course, any year. First-year
            science, final-year engineering, postgrad on a thesis – you’re
            welcome. Enroll now, submit your idea, and build skills that matter
            in class, at work, and in life.
          </p>
        </div>
        <div className="arise-image-group">
          <img src={linepattern} alt="pattern" className="pattern-line" />
          <img src={group} alt="student group" className="group-image" />
        </div>
      </div>
    </section>
  );
};

export default PoweredBySection;
