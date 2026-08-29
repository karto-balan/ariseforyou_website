// ========== IMPORTS ==========
import React from 'react'


// ========== COMPONENT ==========
const Empowering = () => {

  // ========== RENDER ==========
  return (
    <section className='empowering'>
      <div className='custom-padding'>
        <div className='container py-5 px-3'>
          <div class="row align-items-start">
            <div class="col-lg-6 col-md-12 mt-2 px-0">
              <p className='mb-0 txt-white font-bold fs-1'>Empowering Students</p>
              <p className='mb-0 txt-white font-bold fs-1 mt-minus-15'>to Dream, Build and Lead.</p>
            </div>
            {/* <div class="col-lg-6 col-md-12 mt-2 px-0">
              <article className=' emp-line mb-0 fs-5 font-medium txt-white'>ARISE (Aspire. Rise. Impact. Scale. Excel.) is not just another student</article>
                <article className=' emp-line mb-0 fs-5 font-medium txt-white'>program. It's a national-level initiative jointly promoted by HCLTech and</article>
                <article className='emp-line mb-0 fs-5 font-medium txt-white'>Pearson, designed to ignite a wave of student-led innovation across</article>
                <article className=' emp-line mb-0 fs-5 font-medium txt-white'>India. From engineering to arts, commerce to science — if you have an</article>
                <article className=' emp-line mb-0 fs-5 font-medium txt-white'>idea or a fire in your belly to create something real, this is your chance.</article>
            </div> */}
            <div className="col-lg-6 col-md-12 mt-2 px-0">
              <article className="mb-0 fs-5 font-medium txt-white">
                ARISE FOR YOU<sup style={{
                  fontSize: '1.8em',
                  top: '0.1em',
                  position: 'relative'
                }}>™</sup> is not just another student program. It's a national-level initiative jointly promoted by HCLTech and Pearson, designed to ignite a wave of student-led innovation across India. From engineering to arts, commerce to science — if you have an idea or the drive to become one of India's first problem solver, this is your chance.
              </article>
            </div>


          </div>
        </div>
      </div>
    </section>
  )

}

export default Empowering