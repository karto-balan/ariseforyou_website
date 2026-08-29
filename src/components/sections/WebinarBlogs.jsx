import '../../assets/styles/webinarblogs.css'
import womanImage from '../../assets/images/ARISE WB_ Blog temp-06.webp';
import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import '../../assets/styles/TopHeader.css';
import bannerImageUrl from '../../assets/images/blog.png';
import Arise4uBlackLogo from '../../assets/images/logo/arise logo 95.svg';


// Data for the key area boxes
const keyAreas = [
    "Developing a business plan",
    "Understanding marketing strategies",
    "Managing finances and operations",
    "Exploring the basics of innovation and entrepreneurship"
];

const ESBCertification = () => {
    const [isLoading, setIsLoading] = useState(false);
    const [isMediaOpen, setIsMediaOpen] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [showHeading, setShowHeading] = useState(true);

    const headerRef = useRef(null);
    const navigate = useNavigate();
    const location = useLocation();

    const isActive = (path) => location.pathname === path;

    useEffect(() => {
        const handleScroll = () => {
            if (headerRef.current) {
                if (window.scrollY > 50) {
                    headerRef.current.classList.add('sticky');
                    setShowHeading(false); // hide heading
                } else {
                    headerRef.current.classList.remove('sticky');
                    setShowHeading(true); // show heading
                }
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (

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

                    {showHeading && (
                        <section className="privacy-hero-section" style={{
                            display: 'flex',
                            justifyContent: 'center'
                        }}>
                            <h1 className="privacy-hero-title font-bold" style={{ textAlign: 'center', }}>
                                Blogs and Webinar
                            </h1>
                        </section>
                    )}

                </div>
            </section>
            <div className="esb-page-container">
                <div></div>
                <div className="esb-content-wrapper">
                    <header className="esb-header">
                        <div className="header-title-column font-bold">
                            <h1>What is the<br />ESB course?</h1>
                            {/* <div className="esb-help-separator"></div> */}
                             <div className="esb-underline font-regular"></div>
                        </div>
                        <div className="header-text-column font-regular">
                            <p>
                                The Entrepreneurship and Small Business Course (ESB,) is offered in
                                partnership by HCLTech Career Shaper™ and Pearson, as an essential learning experience for aspiring
                                entrepreneurs, ready to make their business plans a reality.
                            </p>
                        </div>
                    </header>

                    <main className="esb-main-content">
                        <div className="left-column">
                            <p className="date-text font-regular">13th August, 2025</p>

                            <div className="text-block font-regular">
                                <strong>The ESB course helps students gain a strong foundation in key areas such as:</strong>
                                <p>Whether you're preparing to pitch an idea or want to build your own venture someday, the ESB Course gives you both the confidence, and credibility, to move forward.</p>
                            </div>

                            <div className="text-block font-regular">
                                <strong>Why it matters -</strong>
                                <p>In today's super competitive landscape, knowing how the business world works is no longer just optional - it's essential. With the ESB Course, students not only build entrepreneurial thinking but also demonstrate job-readiness to future employers and investors.</p>
                            </div>

                            <div className="text-block font-regular">
                                <p>Through ARISE FOR YOU™, the ESB becomes more than just a course - it becomes your launchpad into a future of possibility and purpose. If you're serious about turning ideas into impact, this is where you begin.</p>
                            </div>
                        </div>

                        <div className="right-column">
                            <div className="text-block font-regular">
                                <strong>Unlock Your Inner Entrepreneur:</strong>
                                <p>If you've ever dreamed of starting your own business, this could be your first big step. Offered as the gateway to the ARISE FOR YOU™ program, this globally recognized learning module  is a specialized toolkit, designed to equip students with real-world business knowledge – from planning and launching a venture, to efficiently managing day-to-day operations.</p>
                            </div>

                            <div className="key-areas-grid font-regular">
                                {keyAreas.map((area, index) => (
                                    <div key={index} className="key-area-box">
                                        {area}
                                    </div>
                                ))}
                            </div>

                            <img src={womanImage} alt="Woman in a red blazer writing notes next to a laptop" className="main-image" />
                        </div>
                    </main>
                </div>

                <footer className="esb-footer">
                    <p className="footer-red-text font-bold">Take the first step.</p>
                    <p className="footer-black-text font-bold">Your future in entrepreneurship starts now.</p>
                </footer>
            </div>
        </>
    );
};

export default ESBCertification;