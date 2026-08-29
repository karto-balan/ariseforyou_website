import Spinner from '../spinner/Spinner';
import Footer from '../footer/Footer';
import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import '../../assets/styles/TopHeader.css'; // Make sure this path is correct
import bannerImageUrl from '../../assets/images/deletion.jpg';
import Arise4uBlackLogo from '../../assets/images/logo/arise logo 95.svg';

const DeletionPolicy = () => {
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
              <h1 className="privacy-hero-title font-bold">Data Deletion Policy</h1>
            </section>
          </div>
        </section>


        <section className='legalpage-container mb-5'>
          <div className='custom-padding-three'>
            <div className='legalpage-contents mt-3 pt-3 mt-md-5'>
              <div>
                <p className='font-medium fs-5 '>This document sets forth the legally binding terms and conditions (“Terms”) that govern your participation
                  in the ARISE FOR YOU™ Program (“Program”) organized by HCLTech Career Shaper™ in collaboration
                  with Pearson India.
                </p>
                <p className='font-medium fs-5 '>
                  By registering for or participating in the ARISE FOR YOU™ Program, you agree to comply with and be
                  bound by these Terms.
                </p>
              </div>
              <div className='mt-5'>
                <>
                  <h2 class="mb-3 font-bold txt-blue">1. Definitions</h2>
                  <ul>
                    <li className='font-medium fs-5 '>
                      “Organizers” refers to HCLTech Career Shaper™, Pearson, and Thought Pencil Communications.
                    </li>
                    <li className='font-medium fs-5 '>
                      “Participant” refers to students, faculty, and institutions registering for the Program.
                    </li>
                    <li className='font-medium fs-5 '>
                      “ESB Certification” refers to the Entrepreneurship and Small Business certification by Pearson Certiport.
                    </li>
                    <li className='font-medium fs-5 '>
                      “Program Website” refers to the official ARISE FOR YOU™ website managed by the Organizers.
                    </li>
                  </ul>
                </>
                <>
                  <h2 className="mt-4 mb-3 font-bold txt-blue">2. Eligibility</h2>
                  <ul>
                    <li className="font-medium fs-5">
                      Participants must meet the eligibility criteria outlined in the ARISE FOR YOU™ Eligibility Criteria document.
                    </li>
                    <li className="font-medium fs-5">
                      Institutions must be legally recognized by relevant Indian educational bodies (UGC, AICTE, etc.).
                    </li>
                  </ul>
                </>
                <>
                  <h2 className="mt-4 mb-3 font-bold txt-blue">3. Registration & Enrollment</h2>
                  <ul>
                    <li className="font-medium fs-5">
                      Registration must be completed through the official Program Website.
                    </li>
                    <li className="font-medium fs-5">
                      Enrollment fees of ₹2,990/- per student are payable upfront via the designated payment gateway.
                    </li>
                    <li className="font-medium fs-5">
                      Registrations are confirmed only upon successful payment receipt.
                    </li>
                    <li className="font-medium fs-5">
                      Multiple team registrations from the same institution are allowed.
                    </li>
                    <li className="font-medium fs-5">
                      Participants cannot be part of multiple teams.
                    </li>
                  </ul>
                </>
                <>
                  <h2 className="mt-4 mb-3 font-bold txt-blue">4. Participation Rules</h2>
                  <ul>
                    <li className="font-medium fs-5">
                      All participants must complete the ESB Certification as a pre-requisite for the business challenge.
                    </li>
                    <li className="font-medium fs-5">
                      Business ideas submitted must be original and non-infringing on any intellectual property rights.
                    </li>
                    <li className="font-medium fs-5">
                      Institutions must ensure a minimum of 5 teams participate from their end. Each team must comprise 5 members only.
                    </li>
                    <li className="font-medium fs-5">
                      Teams must follow the prescribed format, deadlines, and submission guidelines.
                    </li>
                  </ul>
                </>
                <>
                  <h2 className="mt-4 mb-3 font-bold txt-blue">5. Intellectual Property</h2>
                  <ul>
                    <li className="font-medium fs-5">
                      The intellectual property of submitted ideas remains with the respective participants.
                    </li>
                    <li className="font-medium fs-5">
                      Organizers reserve the right to use submitted business ideas, presentations, videos, and images for marketing, promotional purposes, and evaluation for the Finale Event.
                    </li>
                    <li className="font-medium fs-5">
                      The ideas of teams that do not progress to the Finale Event will be returned to the respective teams within 30 days of the Finale Event.
                    </li>
                  </ul>
                </>
                <>
                  <h2 className="mt-4 mb-3 font-bold txt-blue">6. Fees & Refund Policy</h2>
                  <ul>
                    <li className="font-medium fs-5">
                      All fees are non-refundable except under valid conditions as outlined in the ARISE FOR YOU™ Refund Policy.
                    </li>
                    <li className="font-medium fs-5">
                      No partial refunds or fee adjustments are permitted.
                    </li>
                    <li className="font-medium fs-5">
                      Organizers are not responsible for any bank or transaction charges incurred during payment.
                    </li>
                  </ul>
                </>
                <>
                  <h2 className="mt-4 mb-3 font-bold txt-blue">7. Disqualification</h2>
                  <p className="font-medium fs-5">
                    Participants may be disqualified under the following conditions:
                  </p>
                  <ul>
                    <li className="font-medium fs-5">
                      Providing false information during registration.
                    </li>
                    <li className="font-medium fs-5">
                      Engaging in plagiarism, unethical behavior, or fraudulent practices.
                    </li>
                    <li className="font-medium fs-5">
                      Violating challenge rules or non-compliance with instructions issued by the Organizers.
                    </li>
                  </ul>
                </>
                <>
                  <h2 className="mt-4 mb-3 font-bold txt-blue">8. Winners & Prizes</h2>
                  <ul>
                    <li className="font-medium fs-5">
                      Winners will be decided by an appointed jury, and all decisions will be final and binding.
                    </li>
                    <li className="font-medium fs-5">
                      Prizes are non-transferable and subject to applicable taxes as per Indian law.
                    </li>
                    <li className="font-medium fs-5">
                      Organizers reserve the right to substitute prizes with similar value items if required.
                    </li>
                  </ul>
                </>
                <>
                  <h2 className="mt-4 mb-3 font-bold txt-blue">9. Privacy & Data Usage</h2>
                  <ul>
                    <li className="font-medium fs-5">
                      Participant data will be collected, stored, and processed in compliance with applicable Indian data privacy laws.
                    </li>
                    <li className="font-medium fs-5">
                      Details regarding privacy practices are outlined in the ARISE FOR YOU™ Privacy Policy.
                    </li>
                  </ul>
                </>
                <>
                  <h2 className="mt-4 mb-3 font-bold txt-blue">10. Liability Limitation</h2>
                  <ul>
                    <li className="font-medium fs-5">
                      Organizers shall not be liable for any indirect, incidental, or consequential damages arising from participation in the Program.
                    </li>
                    <li className="font-medium fs-5">
                      Organizers’ total liability is limited to the amount paid by the participant towards enrollment.
                    </li>
                  </ul>
                </>
                <>
                  <h2 className="mt-4 mb-3 font-bold txt-blue">11. Force Majeure</h2>
                  <ul>
                    <li className="font-medium fs-5">
                      The Organizers shall not be held responsible for any delay or failure in performance resulting from circumstances beyond their reasonable control, including but not limited to natural disasters, government restrictions, pandemics, or disruptions in digital services.
                    </li>
                  </ul>
                </>
                <>
                  <h2 className="mt-4 mb-3 font-bold txt-blue">12. Governing Law & Jurisdiction</h2>
                  <ul>
                    <li className="font-medium fs-5">
                      These Terms shall be governed by and construed in accordance with the laws of India.
                    </li>
                    <li className="font-medium fs-5">
                      Any disputes arising from the Program shall be subject to the exclusive jurisdiction of courts in [Insert City, e.g., Chennai / New Delhi].
                    </li>
                  </ul>
                </>
                <>
                  <h2 className="mt-4 mb-3 font-bold txt-blue">13. Amendments</h2>
                  <ul>
                    <li className="font-medium fs-5">
                      Organizers reserve the right to amend, modify, or update these Terms &amp; Conditions at any time without prior notice. Participants are advised to review the Terms periodically.
                    </li>
                  </ul>
                </>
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

export default DeletionPolicy;