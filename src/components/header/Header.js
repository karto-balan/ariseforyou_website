import React from 'react';
import { useNavigate } from 'react-router-dom';
import ContentsBorderImage from '../../assets/images/svg/Dotted Line.svg';
import RightArrow from '../../assets/images/svg/Right arrow.svg';
// 1. Import the background image
import BackgroundBannerImage from '../../assets/images/ariselanding.webp';
import '../../assets/styles/header.css';


const Header = () => {
  const navigate = useNavigate();

  return (
    // The main container will now manage the positioning of its two children: content and image.
    <section className='header-container'>
      {/* This wrapper holds only the text content */}
      <div className='content-wrapper'>
        <div className='custom-padding new-padding'>
          <div className='header-contents mt-md-5 pt-md-5'>
            <div className='title-box'>
              <p className='txt-size m-0 font-regular txt-black'>Where Young Minds Turn</p>
              <p className='txt-size mt-minus-20 font-bold txt-red mb-0'>Ideas Into Movements.</p>
            </div>
            <div className='img-box ms-1 ms-md-2'>
              <img
                src={ContentsBorderImage}
                alt='Contents Border Image'
              />
            </div>
            <div className='txt-box mt-4'>
              <article className='font-bold txt-size'>A national call for student entrepreneurs. Join ARISE FOR YOU<sup>TM</sup> — a purpose-driven</article>
              <article className='font-bold txt-size'>program that combines entrepreneurship training, global certification,</article>
              <article className='font-bold txt-size'>mentorship, and startup exposure — <span className='txt-red'>all at just ₹2,990.</span></article>
            </div>
            <div className='btn-box d-flex justify-content-start align-items-center'>
              <div className='btn-design bg-red d-flex justify-content-center align-items-center cursor-pointer' onClick={() => navigate("/register")}>
                <p className='mb-0 txt-white font-regular-four txt-size'>Enroll Now</p>
                <img
                  src={RightArrow}
                  alt='Right Arrow'
                  className='ms-1 ms-md-2'
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. This new wrapper holds ONLY the image.
         On mobile, it will appear below the content.
         On desktop, we will use CSS to place the content on top of it. */}
      <div className='header-image-wrapper'>
        <img src={BackgroundBannerImage} alt="Arise program banner" className="header-background-image" />
      </div>


    </section>
  );
};

export default Header;