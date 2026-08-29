import Spinner from '../spinner/Spinner';
import Footer from '../footer/Footer';
import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import '../../assets/styles/TopHeader.css'; // Make sure this path is correct
import bannerImageUrl from '../../assets/images/faqs.webp';
import Arise4uBlackLogo from '../../assets/images/logo/arise logo 95.svg';

const FAQ = () => {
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
              <h1 className="privacy-hero-title font-bold">Frequently Asked <br></br>Questions (FAQs)</h1>
            </section>
          </div>
        </section>


        <section className='legalpage-container mb-5'>
          <div className='custom-padding-three'>
            <div className='legalpage-contents mt-3 pt-3 mt-md-5'>

              {/* GENERAL OVERVIEW SECTION */}
              <div className='mb-5'>
                <h2 className="mb-3 font-bold txt-blue">1. GENERAL OVERVIEW</h2>
                <div className='mb-3'>
                  <h4 className='font-bold'>Q1: What is ARISE FOR YOU™?</h4>
                  <p className='font-medium fs-5'>
                    ARISE FOR YOU™ is a pan-India entrepreneurship skill-building program designed by HCLTech™ in collaboration with Pearson. It integrates the ESB (Entrepreneurship and Small Business) learning module with a national-level business idea.
                  </p>
                </div>
                <div>
                  <h4 className='font-bold'>Q2: Who can participate?</h4>
                  <ul>
                    <li className='font-medium fs-5'>Undergraduate, Postgraduate, and Diploma students from recognized Indian institutions.</li>
                    <li className='font-medium fs-5'>All academic streams include Arts, Science, Commerce, Management, Engineering, and Vocational Studies.</li>
                  </ul>
                </div>
                <div>
                  <h4 className='font-bold mt-3'>Q3: What does the program include?</h4>
                  <ul>
                    <li className='font-medium fs-5'>ESB E-learning + Practice + Certification Exam</li>
                    <li className='font-medium fs-5'>Business Idea Challenge with mentoring</li>
                    <li className='font-medium fs-5'>Opportunity to win grants and participate in national forums</li>
                  </ul>
                </div>
              </div>

              {/* ENROLLMENT SECTION */}
              <div className='mb-5'>
                <h2 className="mt-4 mb-3 font-bold txt-blue">2. ENROLLMENT</h2>
                <div className='mb-3'>
                  <h4 className='font-bold'>Q4: How can I enroll?</h4>
                  <p className='font-medium fs-5'>You can enroll through the official ARISE FOR YOU™ website – www.ariseforyou.com by registering and completing the payment process.</p>
                </div>
                <div className='mb-3'>
                  <h4 className='font-bold'>Q5: What is the enrollment fee?</h4>
                  <p className='font-medium fs-5'>₹2,990/- per student (inclusive of GST) covering the ESB program, mentorship, event participation, and administrative support.</p>
                </div>
                <div className='mb-3'>
                  <h4 className='font-bold'>Q6: Is there a team requirement?</h4>
                  <p className='font-medium fs-5'>Yes, students must form teams of 5 to 10 members from the same institution to participate in the challenge.</p>
                </div>
                <div className='mb-3'>
                  <h4 className='font-bold'>Q7: What if my college is not officially registered?</h4>
                  <p className='font-medium fs-5'>Students can request their institution to contact the ARISE FOR YOU™ team via contact@ariseforyou.com to onboard their college / Team.</p>
                </div>
                <div>
                  <h4 className='font-bold'>Q8: Can I join individually?</h4>
                  <p className='font-medium fs-5'>You can complete the ESB course individually, but challenge participation requires team formation as per the rules.</p>
                </div>
              </div>

              {/* ESB CERTIFICATION SECTION */}
              <div className='mb-5'>
                <h2 className="mt-4 mb-3 font-bold txt-blue">3. ESB CERTIFICATION</h2>
                <div className='mb-3'>
                  <h4 className='font-bold'>Q9: What is ESB Course?</h4>
                  <p className='font-medium fs-5'><b>Level 1:</b> Course Completion Certification will be provided to learners on completion of the learning hours. Certificate will be provided by HCLTech.</p>
                  <p className='font-medium fs-5'><b>Level 2:</b> Learners will need to enroll for certification exam ESB (Entrepreneurship and Small Business) which is an internationally recognized credential provided through Pearson Certiport, tailored for India in collaboration with HCLTech.</p>
                </div>
                <div className='mb-3'>
                  <h4 className='font-bold'>Q10: Is completing the ESB Course mandatory?</h4>
                  <p className='font-medium fs-5'>Yes, completing the course, and receiving the Course Completion Certificate is a pre-requisite for entering the ARISE FOR YOU business challenge.</p>
                </div>
                <div className='mb-3'>
                  <h4 className='font-bold'>Q11: What languages is the course available in?</h4>
                  <p className='font-medium fs-5'>Available in English and Hindi.</p>
                </div>
                <div>
                  <h4 className='font-bold'>Q12: How do I access the learning content?</h4>
                  <p className='font-medium fs-5'>Through the HCLTech’s Learning Platform or designated partner platforms with login credentials provided post-enrollment and completion of Payment.</p>
                </div>
              </div>

              {/* CHALLENGES SECTION */}
              <div className='mb-5'>
                <h2 className="mt-4 mb-3 font-bold txt-blue">4. CHALLENGES</h2>
                <div className='mb-3'>
                  <h4 className='font-bold'>Q13: How is the challenge structured?</h4>
                  <ol style={{ listStyleType: 'none', paddingLeft: '0px' }}>
                    {[
                      "Complete Course Modules",
                      "Receive the ESB Course Completion Certificate",
                      "Team Formation & Business Idea Submission",
                      "Business ideas will be graded by an AI Agent with a par score of 8.5 GPA",
                      "Business ideas above the par score will be provided for manual grading for Stack Ranking",
                      "Teams will need to participate in regional events (Semi Finals) either in person or Virtual which will be announced to the teams",
                      "Top 30 Business ideas will be shortlisted and invited to present at the Finale Event in front of a Jury"
                    ].map((text, index) => (
                      <li key={index} className='font-medium fs-5 mb-2'>
                        <strong>Step {index + 1}:</strong> {text}
                      </li>
                    ))}
                  </ol>
                </div>

              <div className='mb-3'>
                <h4 className='font-bold'>Q14: How are ideas evaluated?</h4>
                <p className='font-medium fs-5'>Ideas are first graded with a par score of 8.5 by an AI Agent based on standard rubrics covering innovation, feasibility, scalability, and presentation quality. Post grading a select list of evaluators will proceed to execute manual stack ranking to shortlist the TOP 30 business ideas.</p>
              </div>
              <div>
                <h4 className='font-bold'>Q15: What are the Grants?</h4>
                <ul>
                  <li className='font-medium fs-5'><b>1st Prize:</b> ₹10 Lakhs</li>
                  <li className='font-medium fs-5'><b>2nd Prize:</b> ₹7 Lakhs</li>
                  <li className='font-medium fs-5'><b>3rd Prize:</b> ₹5 Lakhs</li>
                  <li className='font-medium fs-5'><b>4th & 5th Prize:</b> ₹2 Lakhs each</li>
                  <li className='font-medium fs-5'>Finalists also get participation merits, incubation opportunities, and exposure where applicable.</li>
                  <li className='font-medium fs-5'>Partner badges for participating colleges from HCLTech & Pearson.</li>
                </ul>
              </div>
            </div>

            {/* PAYMENT & REFUND SECTION */}
            <div className='mb-5'>
              <h2 className="mt-4 mb-3 font-bold txt-blue">5. PAYMENT & REFUND</h2>
              <div className='mb-3'>
                <h4 className='font-bold'>Q16: Is the enrollment fee refundable?</h4>
                <p className='font-medium fs-5'>No. Please refer to the Refund Policy Section. Refunds are processed only under specific valid circumstances.</p>
              </div>
              <div>
                <h4 className='font-bold'>Q17: What payment methods are accepted?</h4>
                <p className='font-medium fs-5'>Payments can be made via credit/debit cards, UPI, and net banking through the official payment gateway on the ARISE FOR YOU™ website.</p>
              </div>
            </div>

            {/* IMPORTANT DATES SECTION */}
            <div className='mb-5'>
              <h2 className="mt-4 mb-3 font-bold txt-blue">6. IMPORTANT DATES</h2>
              <div>
                <h4 className='font-bold'>Q18: When does the program start?</h4>
                <ul>
                  <li className='font-medium fs-5'><b>Enrollment Opens:</b> 10/08/2025</li>
                  <li className='font-medium fs-5'><b>Last Date to Enroll:</b> 30/10/2025</li>
                  <li className='font-medium fs-5'><b>Program Commencement:</b> 01/09/2025</li>
                  <li className='font-medium fs-5'><b>Grand Finale:</b> 12/03/2026 and 13/03/2026</li>
                </ul>
                <p className='font-medium fs-5 mt-2'>Any changes in the important dates will be communicated via official communication channels.</p>
              </div>
            </div>

            {/* OTHER SUPPORT SECTION */}
            <div className='mb-5'>
              <h2 className="mt-4 mb-3 font-bold txt-blue">7. OTHER SUPPORT</h2>
              <div className='mb-3'>
                <h4 className='font-bold'>Q19: Who do I contact for queries?</h4>
                <p className='font-medium fs-5'>You can reach the ARISE FOR YOU™ support team at info@ariseforyou.com or support@ariseforyou.com.</p>
              </div>
              <div>
                <h4 className='font-bold'>Q20: Can I volunteer or get involved apart from participating?</h4>
                <p className='font-medium fs-5'>Yes, contact the ARISE FOR YOU™ team for volunteer opportunities.</p>
              </div>
            </div>

            {/* MeitY Startup Hub SECTION */}
            <div className='mb-5'>
              <h2 className="mt-4 mb-3 font-bold txt-blue">8. MeitY Startup Hub</h2>
              <div className='mb-3'>
                <h4 className='font-bold'>Q21: How is MSH involved in the ARISE program?</h4>
                <p className='font-medium fs-5'>MSH is a strategic partner in the ARISE program, ensuring that participants benefit from government-driven initiatives, policies, and ecosystem support. MSH collaborates with HCL to onboard quality innovative ideas which can later be converted into impactful scalable ventures, provide visibility, and connect them with relevant stakeholders within the national startup ecosystem.</p>
              </div>
              <div className='mb-3'>
                <h4 className='font-bold'>Q22: What support will MSH offer beyond this program?</h4>
                <p className='font-medium fs-5'>Beyond ARISE, MSH has onboard the deserving innovative ideas into one of its programs, such as, seed funding schemes, accelerator programs, and corporate innovation partnerships. Startups also gain exposure to government procurement opportunities, global connect programs, and access to MeitY’s ecosystem partners.</p>
              </div>
              <div className='mb-3'>
                <h4 className='font-bold'>Q23: Will MSH help in getting incubation opportunities?</h4>
                <p className='font-medium fs-5'>Yes, MSH works closely with a nationwide network of incubators and Centers of Excellence (COEs). Startups graduating from ARISE can be recommended for incubation or acceleration at these partner centers, depending on their stage of growth, technology readiness and geographical location.</p>
              </div>
              <div className='mb-3'>
                <h4 className='font-bold'>Q24: Will MSH play a role in providing mentoring or networking opportunities?</h4>
                <p className='font-medium fs-5'>MSH offers curated mentoring sessions through its Enabling partners (incubators and accelerators), connects startups with sector experts, and facilitates networking with corporates, investors, and government agencies. Startups also benefit from MSH events, workshops, and demo days to build industry connections.</p>
              </div>
              <div>
                <h4 className='font-bold'>Q25: How can I stay connected to MSH after I graduate from ARISE?</h4>
                <p className='font-medium fs-5'>Graduated innovators can register on the MSH portal to stay connected with ongoing initiatives and networking platforms, and, engage with MeitY’s enabling partners and continue developing their ideas, scaling them to the next level with access to various programs, funding opportunities, and ecosystem events facilitated by MeitY Startup Hub.</p>
              </div>
            </div>


          </div>
        </div>
      </section>

      {/* You had this commented out, but I'll leave it here */}
      {/* <Footer /> */}
    </>

      {/* Spinner for loading state */ }
  { isLoading && <Spinner /> }
    </>
  );
};

export default FAQ;