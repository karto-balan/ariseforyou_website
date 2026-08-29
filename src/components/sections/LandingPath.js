import React from 'react';
import '../../assets/styles/LandingPath.css';

import LandingPathHCLTechLogo from '../../assets/images/23.svg';
import LandingPathCareerShaperLogo from '../../assets/images/user.svg';
import LandingPathPearsonLogo from '../../assets/images/Rupee.svg';
import LandingPathMeityLogo from '../../assets/images/Group (1).svg';
import LandingPathContentsBorderImage from '../../assets/images/ARISE WEBSITE_microsite-18.png';

const LandingPath = () => {
    return (
        <section className='landing-path-section'>
            <div className='landing-path-container pt-5'>
                <div className='landing-path-title-box text-center'>
                    <h2 className='landing-path-title'>Your Path to a ₹ 10,00,000 Grant</h2>
                    <div className='landing-path-border-image-box'>
                        <img 
                            src={LandingPathContentsBorderImage} 
                            alt='Contents Border' 
                            className='landing-path-border-image' 
                        />
                    </div>
                </div>

                <div className='landing-path-carousel d-flex justify-content-center flex-wrap mt-4'>
                    <div className='landing-path-card'>
                        <img src={LandingPathHCLTechLogo} alt='HCLTech Logo' className='landing-path-logo' />
                        <h3>Learn & Certify</h3>
                        <p>Expert-led course for essential skills.</p>
                    </div>

                    <div className='landing-path-card'>
                        <img src={LandingPathCareerShaperLogo} alt='Career Shaper Logo' className='landing-path-logo' />
                        <h3>Get Mentored</h3>
                        <p>Direct guidance from industry leaders.</p>
                    </div>

                    <div className='landing-path-card'>
                        <img src={LandingPathPearsonLogo} alt='Pearson Logo' className='landing-path-logo' />
                        <h3>Find a Team</h3>
                        <p>Build powerful connections with peers.</p>
                    </div>

                    <div className='landing-path-card'>
                        <img src={LandingPathMeityLogo} alt='MeitY Logo' className='landing-path-logo' />
                        <h3>Win the Grant</h3>
                        <p> Compete for a ₹10,00,000 grant.</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default LandingPath;
