import Spinner from '../spinner/Spinner';
import Footer from '../footer/Footer';
import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import '../../assets/styles/TopHeader.css'; // Make sure this path is correct
import bannerImageUrl from '../../assets/images/eligibility.webp';
import Arise4uBlackLogo from '../../assets/images/logo/arise logo 95.svg';

const EligibilityCriteria = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [isMediaOpen, setIsMediaOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const headerRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path) => location.pathname === path;


  useEffect(() => {
    const handleScroll = () => {
      if (headerRef.current) {
        if (window.scrollY > 50) {
          headerRef.current.classList.add('sticky');
        } else {
          headerRef.current.classList.remove('sticky');
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* The main container fragment */}
      <>
        <section
          ref={headerRef}
          className="privacy-header-banner"
          style={{ backgroundImage: `url(${bannerImageUrl})` }}
        >
          <div className="privacy-header-content-wrapper">
            <nav className="privacy-header-nav">
              <img src={Arise4uBlackLogo} alt="arise4u logo" className="privacy-logo" onClick={() => navigate('/')}
                style={{ cursor: 'pointer' }} />

              <button className="hamburger" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                ☰
              </button>

              <div className={`privacy-nav-links ${isMenuOpen ? 'open' : ''}`}>
                <Link to="/" className={`privacy-nav-link ${isActive('/') ? 'active' : ''}`} onClick={() => setIsMenuOpen(false)}>Home</Link>
                <Link to="/about" className={`privacy-nav-link ${isActive('/about') ? 'active' : ''}`} onClick={() => setIsMenuOpen(false)}>About Us</Link>
                <Link to="/programs" className={`privacy-nav-link ${isActive('/programs') ? 'active' : ''}`} onClick={() => setIsMenuOpen(false)}>Programs</Link>
                <Link to="/how-to-enroll" className={`privacy-nav-link ${isActive('/how-to-enroll') ? 'active' : ''}`} onClick={() => setIsMenuOpen(false)} >How to Enroll</Link>
                <Link to="/webinar-blogs" className={`privacy-nav-link ${isActive('/webinar-blogs') ? 'active' : ''}`} onClick={() => setIsMenuOpen(false)} >Webinar and Blogs</Link>
                <Link to="/eligibility" className={`privacy-nav-link ${isActive('/eligibility') ? 'active' : ''}`} onClick={() => setIsMenuOpen(false)}>Who Should Enroll</Link>
                <Link to="/faq" className={`privacy-nav-link ${isActive('/faq') ? 'active' : ''}`} onClick={() => setIsMenuOpen(false)}>FAQ</Link>
                <Link to="/contactus" className={`privacy-nav-link ${isActive('/contactus') ? 'active' : ''}`} onClick={() => setIsMenuOpen(false)}>Contact Us</Link>
                <Link to="/register" className="privacy-join-button">ENROLL NOW</Link>
              </div>


            </nav>

            <section className="privacy-hero-section">
              <h1 className="privacy-hero-title font-bold">Eligibility Criteria</h1>
            </section>
          </div>
        </section>


        <section className='legalpage-container mb-5'>
          <div className='custom-padding-three'>
            <div className='legalpage-contents mt-3 pt-3 mt-md-5'>

              <div>
                <h2 className="mb-3 font-bold txt-blue">1. PROGRAM OVERVIEW</h2>
                <p className='font-medium fs-5'>
                  ARISE FOR YOU <sup>TM</sup> is a national-level entrepreneurial skill development and challenge program jointly organized by HCLTech and Pearson. It aims to Empower, Equip, Enable, and Enthuse students across India through the ESB Course Completion Certification and a structured business idea challenge.
                </p>
              </div>

              <div className='mt-5'>
                <h2 className="mb-3 font-bold txt-blue">1.1 WHO CAN APPLY</h2>
                <p className='font-medium fs-5'>
                  The following eligibility conditions apply for participation in the ARISE FOR YOU™ program:
                </p>

                <h3 className="mt-4 mb-3 font-bold txt-blue">1.2 STUDENTS</h3>
                <ul className="list-unstyled">
                  <li className='font-medium fs-5 mb-2'>
                    <strong>Educational Level:</strong> Undergraduate (UG), Postgraduate (PG), and Diploma students from any recognized college or university in India.
                  </li>
                  <li className='font-medium fs-5 mb-2'>
                    <strong>Streams/Disciplines:</strong> Open to all academic streams including but not limited to Arts, Science, Commerce, Engineering, Management, Law, and Vocational Studies.
                  </li>
                  <li className='font-medium fs-5 mb-2'>
                    <strong>Age Limit:</strong> Participants must be 18-26 years old at the time of registration/application deadline.
                  </li>
                  <li className='font-medium fs-5 mb-2'>
                    <strong>Citizenship:</strong> Indian Citizens enrolled in Indian academic institutions.
                  </li>
                </ul>

                <h3 className="mt-4 mb-3 font-bold txt-blue">1.3 INSTITUTIONS</h3>
                <p className='font-medium fs-5'>
                  Colleges and universities recognized by AICTE, UGC, or equivalent regulatory bodies in India.
                </p>

                <h3 className="mt-4 mb-3 font-bold txt-blue">1.4 CHALLENGE-SPECIFIC CRITERIA</h3>
                <ul className="list-unstyled">
                  <li className='font-medium fs-5 mb-2'>
                    <strong>Team Composition:</strong> A team can consist of a minimum of 5 up to 10 student members from the same institution. Each individual must have a unique participation registration with only one team.
                  </li>
                  <li className='font-medium fs-5 mb-2'>
                    <strong>Idea Submission:</strong> Business ideas submitted must be original, self-created and not infringe on any third-party intellectual property rights.
                  </li>
                  <li className='font-medium fs-5 mb-2'>
                    <strong>Certification Requirement:</strong> All participating students must complete the ESB Certification as part of their eligibility for the challenge.
                  </li>
                </ul>
              </div>

              <div className='mt-5'>
                <h2 className="mb-3 font-bold txt-blue">1.5 PARTICIPATION FEE</h2>
                <p className='font-medium fs-5'>
                  A participation fee of ₹2,990/- per student is applicable, covering:
                </p>
                <ul>
                  <li className='font-medium fs-5'>ESB: E-learning, Practice, and Course Completion Certification</li>
                  <li className='font-medium fs-5'>Participation in ARISE Challenge</li>
                  <li className='font-medium fs-5'>Event Logistics and Administrative Support</li>
                  <li className='font-medium fs-5'>Any applicable taxes</li>
                </ul>
              </div>

              <div className='mt-5'>
                <h2 className="mb-3 font-bold txt-blue">1.6 INELIGIBILITY CONDITIONS</h2>
                <ul>
                  <li className='font-medium fs-5'>Students or institutions involved in legal disputes related to academic or certification fraud.</li>
                  <li className='font-medium fs-5'>Participants or institutions failing to comply with registration processes, fee payments, Or other stated Terms & Conditions.”.</li>
                  <li className='font-medium fs-5'>Individuals 17 years of age and below (or) 27 years and above are not eligible.</li>
                </ul>
              </div>

              <div className='mt-5'>
                <h2 className="mb-3 font-bold txt-blue">1.7 SPECIAL NOTES</h2>
                <ul>
                  <li className='font-medium fs-5'>Final discretion on participant eligibility rests with HCLTech and Pearson.</li>
                  <li className='font-medium fs-5'>Verification of credentials may be undertaken at any stage of the program. Non-Compliance with program terms may lead to disqualification without refund.</li>
                  <li className='font-medium fs-5'>Participants must commit to attending all required sessions and complete the course, including modules, workshops, mentoring, and pitch events within a given/guided timeline. Non-attendance may result in disqualification.</li>
                  <li className='font-medium fs-5'>Team’s Project submission/ideas will undergo grading through AI Agent with a pass score of 8.5 GPA. Only projects above the pass score will qualify for the regionals & finals.</li>
                </ul>
              </div>

            </div>
          </div>
        </section>

        {/* You had this commented out, but I'll leave it here */}
        {/* <Footer /> */}
      </>

      {/* Spinner for loading state */}
      {isLoading && <Spinner />}
    </>
  );
};

export default EligibilityCriteria;