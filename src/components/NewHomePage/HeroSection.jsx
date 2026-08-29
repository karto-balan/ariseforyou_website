import React from "react";
import "../../assets/styles/HeroSection.css";
import backgroundColor from "../../assets/images/backgroundColor.webp";
import man from "../../assets/images/man.webp";
import Iare from "../../assets/images/iare logo.png";
import StepsSection from "./StepSection";
import GirlShocked from "./GirlShocked";
import PoweredBySection from "./PoweredBySection";
import PowerhouseSection from "./PowerHouse";
import DreamSection from "./DreamSection";
import { Navigate, useNavigate } from "react-router-dom";

const HeroSection = () => {
  const navigate = useNavigate();
  return (
    <>
    <div
      className="hero-wrapper"
      style={{ backgroundImage: `url(${backgroundColor})` }}
    >
      {/* ===== Text Content ===== */}
      <div className="text-block font-medium">
        <h2>
          You Bring the Idea.
          <br />
          We Bring the Stage
        </h2>
        <h1 className="font-extra-bold">Arise For You™</h1>
        <button className="new-enroll-btn font-extra-bold" onClick={() => navigate('/register')}>ENROLL NOW</button>
      </div>

      {/* ===== Foreground Image ===== */}
      <img src={man} alt="Person" className="hero-person" />

      {/* ===== Partner Section ===== */}
      {/* <div className="partners-bar ">
        <div className="partners-row">
          <h3>
            <span className="highlight font-extra-bold">OUR PARTNERS</span>
          </h3>
          <div className="logos">
            <img
              src={Iare}
              alt="IARE"
            />
            <div className="logos">
               <img
              src={Iare}
              alt="IARE"
            />
            </div>
            <div className="logos">
               <img
              src={Iare}
              alt="IARE"
            />
            </div>
          </div>
        </div>
      </div> */}

      {/* ===== Footer Section ===== */}
      <div className="footer-bar font-extra-bold">
        <p>
          Don’t just think it. Build it. Be on India’s first Problem Solver
          Directory
        </p>
      </div>

    </div>

<StepsSection />
<GirlShocked />
<PoweredBySection />
<PowerhouseSection />
<DreamSection />
    </>
  );
};

export default HeroSection;
