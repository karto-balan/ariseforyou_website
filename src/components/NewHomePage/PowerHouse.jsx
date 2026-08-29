import React, { useState } from "react";
import "../../assets/styles/PowerHouse.css";
import hcltechLogo from "../../assets/images/Hcl.svg";
import pearsonLogo from "../../assets/images/pearson.svg";
import meityLogo from "../../assets/images/meity.svg";
import hclImage from "../../assets/images/hcltech.webp";
import pearsonImage from "../../assets/images/pearson.webp";
import meityImage from "../../assets/images/meity.webp";
import blueball from "../../assets/images/blueball.svg";
import orangeball from "../../assets/images/orangeball.svg";

const PowerhouseSection = () => {
  const [activeCard, setActiveCard] = useState("hcl");

  const content = {
    hcl: {
      title: "HCLTech – The OG Innovator",
      desc: `They’ve been tech-ing before tech was cool.\n
From coding the future to powering Fortune 500s, HCLTech is one of India’s biggest global tech giants. They don’t just build software – they build possibilities.\n
And now, they’re channeling that same innovation energy to fuel young entrepreneurs like YOU to dream, design, and disrupt.`,
      img: hclImage,
    },
    pearson: {
      title: "Pearson – The Global Learning Guru",
      desc: `Think of Pearson as that super-smart friend who actually makes studying fun.\n
They’ve been shaping minds across 70+ countries, creating future-ready learners for over a century.\n
Now, they’re teaming up to help you level up with world-class certifications, skill creds, and real-world learning that actually matters.`,
      img: pearsonImage,
    },
    meity: {
      title: "MeitY Startup Hub – The Ecosystem Enabler",
      desc: `The MeitY Startup Hub is basically India’s launchpad for next-gen founders.\n
They help bold ideas meet real opportunities — connecting startups, investors, and mentors under one digital sky.\n
With their backing, your idea isn’t just a project... it’s a potential headline.`,
      img: meityImage,
    },
  };

  return (
    <section className="powerhouse-section">
      {/* Decorative balls */}
      <img src={blueball} alt="" className="powerhouse-blueball" />
      <img src={orangeball} alt="" className="powerhouse-orangeball" />

      <div className="powerhouse-header">
        <h2 className="powerhouse-heading font-extra-bold">
          The Powerhouses Behind{" "}
          <span className="powerhouse-highlight">ARISE FOR YOU™</span>
        </h2>
        <p className="powerhouse-subtext font-regular">
          Because every movement needs a few legends behind the scenes
        </p>
      </div>

      <div className="powerhouse-container">
        {/* Left side cards */}
        <div className="powerhouse-cards">
          <div
            className={`powerhouse-card ${
              activeCard === "hcl" ? "active" : ""
            }`}
            onClick={() => setActiveCard("hcl")}
          >
            <img src={hcltechLogo} alt="HCLTech" />
          </div>

          <div
            className={`powerhouse-card ${
              activeCard === "pearson" ? "active" : ""
            }`}
            onClick={() => setActiveCard("pearson")}
          >
            <img src={pearsonLogo} alt="Pearson" />
          </div>

          <div
            className={`powerhouse-card ${
              activeCard === "meity" ? "active" : ""
            }`}
            onClick={() => setActiveCard("meity")}
          >
            <img src={meityLogo} alt="MeitY Startup Hub" />
          </div>
        </div>

        {/* Right side dynamic content */}
        <div className="powerhouse-content">
          <div className="powerhouse-content-card">
            <img
              src={content[activeCard].img}
              alt={content[activeCard].title}
              className="powerhouse-content-image"
            />
            <div className="powerhouse-content-text">
              <h3 className="font-bold">{content[activeCard].title}</h3>
              <p className="font-medium"
                dangerouslySetInnerHTML={{
                  __html: content[activeCard].desc.replace(/\n/g, "<br/>"),
                }}
              ></p>
            </div>
          </div>
        </div>
      </div>

      <p className="powerhouse-footer font-extra-bold">
        Together, They’re Not Just Building Entrepreneurs —{" "}
        <br />
        <span className="powerhouse-highlight2">
          They’re Building India’s Next Big Wave of Problem Solvers.
        </span>
      </p>
    </section>
  );
};

export default PowerhouseSection;
