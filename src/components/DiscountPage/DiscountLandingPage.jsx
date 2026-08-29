import React from "react";
import "../../assets/styles/DiscountLandingPage.css";

import BackgroundLayer from "../../assets/images/backgroungLayer.png";
import OfferCardImage from "../../assets/images/studentimage-10.png";

import HCLLogo from "../../assets/images/Hcl.svg";
import CareerShaperLogo from "../../assets/images/career.svg";
import AriseLogo from "../../assets/images/arise_logo.svg";

export default function DiscountPage() {

      // Secure encoded discount token
  const DISCOUNT_HASH = "ZGlzY291bnQtMjAyNS1zZWNyZXQ="; //secret key for discount
  return (
    <div
      className="landing-container"
      style={{
        backgroundImage: `url(${BackgroundLayer})`,
      }}
    >
      <div className="landing-box">

        {/* LOGO ROW */}
        <div className="logo-row">
          <div className="left-logos">
            <img src={HCLLogo} alt="HCL Logo" className="logo-img hcl-logo" />
            <img src={CareerShaperLogo} alt="Career Shaper Logo" className="logo-img cs-logo" />
          </div>

          <div className="right-logos">
            <img src={AriseLogo} alt="Arise4U Logo" className="logo-img arise-logo" />
          </div>
        </div>

        {/* HEADER TEXT */}
        <div className="landing-header">
          <h1>The Arise For You™ <br></br>Ideathon is here</h1>
        </div>

        {/* OFFER CARD IMAGE */}
        <div className="offer-image-wrapper">
          <img 
            src={OfferCardImage}
            alt="Offer Card"
            className="offer-card-img"
          />
        </div>

        {/* BENEFITS SECTION */}
        <div className="benefits-box">

          <div className="benefits-top-text">
            <span>No hidden costs</span>
            <div className="divider"></div>
            <span>Open to students across colleges & streams</span>
          </div>

          <div className="benefits-grid">

            <div className="benefit-item">
              <p>
                A chance to win grants up to <strong>₹10 Lakhs</strong>, 
                along with incubation & internship opportunities
              </p>
            </div>

            <div className="vertical-line"></div>

            <div className="benefit-item">
              <p>
                <strong>Workshop series</strong> from industry and startup experts
              </p>
            </div>

            <div className="vertical-line"></div>

            <div className="benefit-item">
              <p>
                Entry into the <strong>Arise For You™ Ideathon</strong>
              </p>
            </div>

          </div>

          <p className="spot-text">
            Spots are limited – register fast and don’t miss your chance to become an entrepreneur.
          </p>

          <p className="deadline-text">
            Offer valid only for December 2025
          </p>

         <a 
  //  href={`https://democenter.in/ariseforyou/register?discount=${DISCOUNT_HASH}`} https://ariseforyou.com/
   // href={`http://localhost:3000/ariseforyou/register?discount=${DISCOUNT_HASH}`}
       href={`https://ariseforyou.com/register?discount=${DISCOUNT_HASH}`}
  target="_blank"
  rel="noopener noreferrer"
  className="register-btn"
>
  Register Today
</a>

          <p className="esb-note">
            Entrepreneurship & Small Business (ESB) course included
          </p>

          <p className="footer-tagline">
            Think like a founder. Build like a disruptor.
          </p>

        </div>

      </div>
    </div>
  );
}
