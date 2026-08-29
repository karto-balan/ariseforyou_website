// ========== IMPORTS ==========
import React, { useState, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'react-toastify/dist/ReactToastify.css';

// Pages
import FAQ from './components/pages/FAQ';
import TermsAndConditions from './components/pages/TermsAndCondition';
import PrivacyPolicy from './components/pages/PrivacyPolicy';
import RefundPolicy from './components/pages/RefundPolicy';

// Layouts & Components
import HeaderTopSection from './components/header/HeaderTopSection';
import Homepage from './Layouts/HomepageLayout/Homepage';
import Footer from './components/footer/Footer';
import AboutPages from './Layouts/AboutpageLayout/AboutPages';
import ProgramLayouts from './Layouts/ProgramsLayout/ProgramLayouts';
import ScrollToTop from './components/ScrollToTop';
import Contactus from './components/contactus/Contactus';
import EligibilityCriteria from './components/pages/EligibilityCriteria';
import DeletionPolicy from './components/pages/DeletionPolicy';
import HowToEnroll from './Layouts/HowToEnrollLayout/HowToEnroll';
import WebinarBlogs from './components/sections/WebinarBlogs';
import RegistrationForm from './components/registrationComp/register';
import HomePageModal from './components/popupmodels/HomePageModal';
import PaymentSuccess from './components/registrationComp/PaymentSuccess';
import PaymentFailure from './components/registrationComp/PaymentFailure';
import WebinarAndBlogs from './Layouts/WebinarandBlogsLayout/WebinarAndBlogs';
import StepperForm from './components/StepperFormComp/StepperForm';
import NewWebinarAndBlogsDetails from './components/sections/NewWebinarAndBlogsDetails'
import BlogsDetailsPage from './components/sections/BlogsDetailsPage';

import StudentDetailsPage from './components/sections/StudentDetailsPage'
import LandingPage from './components/sections/LandingPage';
import HeroSection from './components/NewHomePage/HeroSection';
import DiscountLandingPage from './components/DiscountPage/DiscountLandingPage';
function App() {
  const location = useLocation();
  const [showModal, setShowModal] = useState(false);

  // 🔹 Version check for cache-busting
  useEffect(() => {
    fetch('/version.txt')
      .then(res => res.text())
      .then(version => {
        const currentVersion = localStorage.getItem('app_version');
        if (currentVersion && currentVersion !== version.trim()) {
          window.location.reload(true); // force reload when version changes
        }
        localStorage.setItem('app_version', version.trim());
      })
      .catch(() => {
        console.warn("version.txt not found, skipping version check");
      });
  }, []);

  // Scroll event listener for homepage modal
  useEffect(() => {
    if (location.pathname === '/') {
      const handleScroll = () => {
        setShowModal(true);
        window.removeEventListener('scroll', handleScroll);
      };

      window.addEventListener('scroll', handleScroll);

      return () => {
        window.removeEventListener('scroll', handleScroll);
      };
    }
  }, [location.pathname]);

  // close modal handler
  const handleCloseModal = () => {
    setShowModal(false);
  };

  const hideHeaderTopOn = [
    '/faq',
    '/terms-and-conditions',
    '/privacy-policy',
    '/refund-policy',
    '/data-deletion',
    '/eligibility-criteria',
    '/contactus',
    // '/webinar-blogs',
    '/eligibility',
    '/register',
    '/enroll',
    '/discount-register'
  ];

  const hideFooter = [

    '/enroll',
        '/discount-register'
  ];

  const shouldShowHeaderTop = !hideHeaderTopOn.includes(location.pathname);

  const shouldShowFooterTop = !hideFooter.includes(location.pathname);

  return (
    <>
      <ScrollToTop />
      <ToastContainer position="top-right" autoClose={1000} />
      <div className="app">
        {shouldShowHeaderTop && <HeaderTopSection />}

        <Routes>
          <Route path="/" element={<HeroSection />} />
          <Route path="/about" element={<AboutPages />} />
          <Route path="/programs" element={<ProgramLayouts />} />
          <Route path="/how-to-enroll" element={<HowToEnroll />} />
          <Route path="/webinar-blogs" element={<WebinarAndBlogs />} />
          <Route path="/webinar-details/:id" element={<NewWebinarAndBlogsDetails />} />
          <Route path="/blog-details/:id" element={<BlogsDetailsPage />} />
          <Route path="/eligibility" element={<EligibilityCriteria />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/contactus" element={<Contactus />} />
          <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/refund-policy" element={<RefundPolicy />} />
          <Route path="/data-deletion" element={<DeletionPolicy />} />
          <Route path="/register" element={<StepperForm />} />
          <Route path="/staytuned" element={<WebinarAndBlogs />} />
          <Route path="/payment-success" element={<PaymentSuccess />} />
          <Route path="/payment-failure" element={<PaymentFailure />} />

          <Route path="/details" element={<StudentDetailsPage />} />


          <Route path="/enroll" element={<LandingPage />} />
             {/* <Route path="/landing-page" element={<Homepage />} /> */}

               <Route path="/discount-register" element={<DiscountLandingPage />} />



        </Routes>

        {/* Render HomePageModal only on homepage */}
        {location.pathname === '/' && (
          <HomePageModal show={showModal} onClose={handleCloseModal} />
        )}


        {shouldShowFooterTop && <Footer />}
      </div>
    </>
  );
}

export default App;
