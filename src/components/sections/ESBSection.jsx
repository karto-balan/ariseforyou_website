// components/ESBSection.js
import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../../assets/styles/ESBSection.css';
import manImage from '../../assets/images/single.webp';

const ESBSection = () => {
    const navigate = useNavigate();
    return (
        <section className="esb-section common-spacing">
            <div className="esb-card">
                <div className="esb-left font-bold">
                    <h2>What is ESB?</h2>
                    <div className="esb-underline font-regular"></div>
                    <p className='font-regular'>
                        ESB (Entrepreneurship and Small Business) is more than just a learning module – it’s a globally recognized course that empowers learners with the mindset, knowledge, and skills to start, grow, and sustain a business in the real world
                    </p>
                    <button className="know-more-btn" onClick={() => navigate('/programs')}
                    >Know More &gt;</button>
                </div>

                <div className="esb-image-container">
                    <img src={manImage} alt="Businessman" />
                </div>

                <div className="esb-right font-regular">
                    <h4>It covers key areas such as:</h4>
                    <ul>
                        <li>Creating an effective business plan</li>
                        <li>Managing finances efficiently</li>
                        <li>Successfully marketing a great idea</li>
                    </ul>
                </div>
            </div>

            <div className="esb-steps">
                <div className="steps-bar font-regular">To become eligible for ‘ARISE FOR YOU™’, students must:</div>
                <div className="steps-timeline font-regular">
                    <div className="step">
                        <div className="dot" />
                        <p>Enrol for the ESB Certification</p>
                    </div>
                    <div className="step">
                        <div className="dot" />
                        <p>Successfully complete the ESB ( Entrepreneurship and Small Business ) course</p>
                    </div>
                    <div className="step">
                        <div className="dot" />
                        <p>Form a team of minimum 5 and maximum 10 members</p>
                    </div>
                    <div className="step">
                        <div className="dot" />
                        <p>Enter your team into ARISE FOR YOU<sup>TM</sup> in the learner dashboard</p>
                    </div>
                    <div className="step">
                        <div className="dot" />
                        <p>Get ready to be more than a student. Be a Founder!</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ESBSection;
