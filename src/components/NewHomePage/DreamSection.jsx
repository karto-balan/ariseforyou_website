import React from "react";
import "../../assets/styles/DreamSection.css";
import bottombg from "../../assets/images/bottombg.webp";

const DreamSection = () => {
  return (
    <>
    <section
      className="dream-section"
      style={{ backgroundImage: `url(${bottombg})` }}
    >
      <div className="dream-overlay">
        {/* Top Text Boxes */}
        <div className="dream-box">
          <p className="font-medium">
            Top 100 Ideas. One Launchpad. Infinite Possibilities
            <br />
        
              Get incubated @ MeitY Startup Hub
        
          </p>
        </div>

        <div className="dream-box">
          <p className="font-medium">
            The top 30 ideas take the big stage on{" "}
         <strong> March  12–13, 2026.</strong>
            <br />
            Time to bring your A-game
          </p>
        </div>

        <div className="dream-box dream-box-dark">
          <p className="font-medium">
          <strong> Prizes & Perks That Hit Different</strong>
            <br />
          <strong>  Winner: </strong> 10 Lakh Grant 
            <br />
           <strong> 2nd Place:</strong> 7 Lakh Grant
            <br />
          <strong>  3rd Place: </strong>5 Lakh Grant
            <br />
           <strong> Consolation (3 Teams): </strong>1 Lakh Each
            <br />
            <strong>Top 100 Students:</strong> Paid Internships
            <br />+ serious brag rights
          </p>
        </div>

        {/* Footer Text */}
        <h2 className="dream-footer font-extra-bold">
          Dream big. Pitch bold. Win bigger.
        </h2>
      </div>
    </section>
    <div className="orange">

    </div>
    </>
  );
};

export default DreamSection;
