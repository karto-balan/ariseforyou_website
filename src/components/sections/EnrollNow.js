// ========== IMPORTS ==========
import React from 'react'
import { useNavigate } from 'react-router-dom';


// ========== COMPONENT ==========
const EnrollNow = () => {
const navigate = useNavigate();

  // ========== RENDER ==========
  return (
    <section id='enrollnow' className='enrollnow my-3 my-md-5'>
      <div className='custom-padding'>
          <div className="row align-items-center">
            <div className="col-12 col-md-6 col-lg-3 px-2 my-1">
              <div className='enrollnow-txt-box p-3 one d-flex flex-column justify-content-center align-items-center'>
                {/* <article className='font-bold fs-5'>Global certification from</article> */}
                <article className='font-bold fs-5'>Course Completion </article>
                <article className='font-bold fs-5'>Certification (ESB –</article>
                <article className='font-bold fs-5'>Entrepreneurship and</article>
                <article className='font-bold fs-5'>Small Business)</article>
              </div>
            </div>
            <div class="col-12 col-md-6 col-lg-3 px-2 my-1">
              <div className='enrollnow-txt-box p-3 two d-flex flex-column justify-content-center align-items-center'>
                <article className='font-bold fs-5'>National Level</article>
                <article className='font-bold fs-5'>Recognition & Startup </article>
                <article className='font-bold fs-5'>Exposure</article>
              </div>
            </div>
            <div class="col-12 col-md-6 col-lg-3 px-2 my-1">
              <div className='enrollnow-txt-box p-3 three d-flex flex-column justify-content-center align-items-center'>
                <article className='font-bold fs-5'>Opportunity to be a part of </article>
                <article className='font-bold fs-5'> India’s First Problem </article>
                <article className='font-bold fs-5'>Solver Directory</article>
              </div>
            </div>
            <div class="col-12 col-md-6 col-lg-3 px-2 my-1">
              <div className='enrollnow-txt-box p-3 four d-flex flex-column justify-content-center align-items-center'>
                <article className='font-bold fs-5'>Access to India’s</article>
                <article className='font-bold fs-5'>Fastest-Growing</article>
                <article className='font-bold fs-5'>Innovation Ecosystem</article>
              </div>
            </div>
        </div>
        <div className='enrollnow-title-box mt-5'>
          <p className='font-bold text-center txt-size mb-0'>Designed for college students from 20+ states and UTs</p>
          <p className='font-bold text-center txt-size mb-0 mt-minus-10'>Backed by industry leaders. Built for impact.</p>
        </div>
        <br />
         <div className='btn-box d-flex justify-content-center align-items-center'>
            <div className='btn-design bg-red d-flex justify-content-center align-items-center cursor-pointer' onClick={() => navigate("/how-to-enroll")}>
              <p className='mb-0 txt-white font-regular-four fs-4'>Enroll now</p>
              <svg className='ms-2' width="20" height="20"  data-name="Layer 1" fill='white' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16"><path d="M4.38 12.19 8.57 8 4.38 3.81l1.53-1.52L11.62 8l-5.71 5.71-1.53-1.52z"/></svg>
          </div>
        </div>
        <br />
      </div>
    </section>
  )

}

export default  EnrollNow