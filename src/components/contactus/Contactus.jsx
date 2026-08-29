import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { FaInstagram, FaFacebookF, FaLinkedinIn } from 'react-icons/fa';
import { VscRefresh } from 'react-icons/vsc';
import { toast } from 'react-toastify';
import axios from 'axios'; 
import '../../assets/styles/TopHeader.css';
import '../../assets/styles/contactus.css';
import bannerImageUrl from '../../assets/images/contactus.webp';
import Arise4uBlackLogo from '../../assets/images/logo/arise logo 95.svg';

const ContactUs = () => {
    const headerRef = useRef(null);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [showHeading, setShowHeading] = useState(true);
    const navigate = useNavigate();
    const location = useLocation();

    const isActive = (path) => location.pathname === path;

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        contact: '',
        message: '',
        robotCheck: false,
    });

    const [loading, setLoading] = useState(false); // ✅ Loader state

    useEffect(() => {
        const handleScroll = () => {
            if (headerRef.current) {
                if (window.scrollY > 50) {
                    headerRef.current.classList.add('sticky');
                    setShowHeading(false); // Hide heading
                } else {
                    headerRef.current.classList.remove('sticky');
                    setShowHeading(true); // Show heading
                }
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);


    const handleChange = (e) => {
        const { name, value } = e.target;
        if (name === 'contact') {
            if (/^\d{0,10}$/.test(value)) {
                setFormData((prev) => ({ ...prev, [name]: value }));
            }
        } else {
            setFormData((prev) => ({ ...prev, [name]: value }));
        }
    };

    const handleCheckboxChange = (e) => {
        setFormData((prev) => ({ ...prev, robotCheck: e.target.checked }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const { name, email, contact, message, robotCheck } = formData;

        // ✅ Validation
        if (!name || !email || !contact || !message) {
            toast.error('All fields are required.');
            return;
        }
        if (!/^\d{10}$/.test(contact)) {
            toast.error('Contact number must be exactly 10 digits.');
            return;
        }
        if (!robotCheck) {
            toast.error('Please verify that you are not a robot.');
            return;
        }

        try {
            setLoading(true);

            // ✅ API call
            const response = await axios.post('https://prodapi.ariseforyou.com/api/contact', {
                name,
                email,
                phone_number: contact,
                description: message // ✅ map to API's expected key
            });


            if (response.data.success) {
                toast.success('Form submitted successfully!');
                setFormData({
                    name: '',
                    email: '',
                    contact: '',
                    message: '',
                    robotCheck: false,
                });
            } else {
                toast.error(response.data.message || 'Something went wrong.');
            }
        } catch (error) {
            console.error(error);
            toast.error(error.response?.data?.message || 'Failed to submit the form.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            {/* Banner Header */}
            <section
                ref={headerRef}
                className="privacy-header-banner"
                style={{ backgroundImage: `url(${bannerImageUrl})` }}
            >
                <div className="privacy-header-content-wrapper">
                    <nav className="privacy-header-nav">
                        <img
                            src={Arise4uBlackLogo}
                            alt="arise4u logo"
                            className="privacy-logo"
                            onClick={() => navigate('/')}
                            style={{ cursor: 'pointer' }}
                        />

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
                        <section className="privacy-hero-section" style={{ display: 'flex', justifyContent: 'center' }}>
                            <h1 className="privacy-hero-title font-bold" style={{ textAlign: 'center' }}>Contact Us</h1>
                        </section>
                    )}

                </div>
            </section>

            {/* Contact Section */}
            <div className="contact-us-section">
                <div className="contact-info-column">
                    <h2 className="contact-title font-bold">Get in touch</h2>
                    <div className="esb-underline font-regular"></div>
                    <p className='font-regular'>
                        Got a question?
                        <br />
                        You might find the answers at our <Link to="/faq">FAQs page</Link>.
                    </p>
                    <p className='font-regular'>
                        Otherwise, you can reach us at
                        <br />
                        <a href="mailto:contact@ariseforyou.com" className="email-link">
                            contact@ariseforyou.com
                        </a>{' '}
                        or on social media.
                    </p>
                    <div className="social-icons">
                        <a href="https://www.instagram.com/arise4uofficial/" className="social-icon" target="_blank" rel="noopener noreferrer">
                            <FaInstagram />
                        </a>
                        <a href="https://www.facebook.com/arise4uofficial" className="social-icon" target="_blank" rel="noopener noreferrer">
                            <FaFacebookF />
                        </a>
                        <a href=" https://www.linkedin.com/company/arise4uofficial/" className="social-icon" target="_blank" rel="noopener noreferrer">
                            <FaLinkedinIn />
                        </a>
                        <a href="https://x.com/arise4uofficial" className="social-icon x-icon" target="_blank" rel="noopener noreferrer">
                            X
                        </a>
                    </div>
                </div>

                {/* Form */}
                <div className="contact-form-column font-bold">
                    <h3>Write to us!</h3>
                    <form onSubmit={handleSubmit}>
                        <input
                            type="text"
                            name="name"
                            placeholder="NAME"
                            value={formData.name}
                            onChange={handleChange}
                            required
                        />
                        <input
                            type="email"
                            name="email"
                            placeholder="EMAIL"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                        <input
                            type="text"
                            name="contact"
                            placeholder="CONTACT"
                            value={formData.contact}
                            onChange={handleChange}
                            required
                        />
                        <textarea
                            name="message"
                            placeholder="MESSAGE"
                            rows="6"
                            value={formData.message}
                            onChange={handleChange}
                            required
                        ></textarea>

                        <div className="recaptcha-mock">
                            <div className="recaptcha-checkbox">
                                <input
                                    type="checkbox"
                                    id="robot-check"
                                    checked={formData.robotCheck}
                                    onChange={handleCheckboxChange}
                                    required
                                />
                                <label htmlFor="robot-check">I'm not a robot</label>
                            </div>
                            <VscRefresh className="recaptcha-refresh-icon" />
                        </div>

                        <button type="submit" disabled={loading}>
                            {loading ? 'Submitting...' : 'SUBMIT'}
                        </button>
                    </form>
                </div>
            </div>
        </>
    );
};

export default ContactUs;
