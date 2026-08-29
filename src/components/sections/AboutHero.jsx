import React from 'react';
import '../../assets/styles/abouthero.css';
import MainImage from '../../assets/images/abouthero.webp';
// import MainImage from '../../assets/images/ARISE WEBSITE_about us-02.png'

const StudentEntrepreneursSection = () => {
  return (
      <section className="py-5 entrepreneur-section">
      <div className="container mb-5">
        <div className="mb-4">
          <h2 className="fw-normal font-regular txt-black">
            <span className="fw-bold ">A</span>ccelerated <span className="fw-bold">R</span>ise of <span className="fw-bold">I</span>ndia’s <span className="fw-bold">S</span>tudent <span className="fw-bold">E</span>ntrepreneurs – is<br />
          more than just a program.
            <div>
            <span className="color font-regular font-bold">It’s a movement. For You!</span>
            </div>
          </h2>
          <p className=" font-medium mt-3 txt-size">
            A nationwide call to action for young minds with the passion to build, solve, and lead.
          </p>
          <p className="font-medium txt-size">
            At its heart, 'ARISE FOR YOU<sup style={{
                  fontSize: '1.8em',
                  top: '0.1em',
                  position: 'relative'
                }}>™</sup>' is driven by a powerful belief: that India’s youth have the ideas, energy, and grit to shape
            the businesses, and solutions, of tomorrow. But they need the right spark. The right stage. And the right support.
          </p>
          <p className="font-medium final-size">That's where we come in.</p>
        </div>
      </div>

      {/* Full-width blue background block */}
      <div className="blue-background-wrapper position-relative">
        <div className="bg-blue-block"></div>

        <div className="container image-wrapper position-relative z-1">
          <div className="row align-items-stretch">
            <div className="col-lg-8 mb-3 mb-lg-0">
              <img
                src={MainImage}
                alt="Student Entrepreneurs"
                className="img-fluid w-100 h-100 object-fit-cover rounded"
              />
            </div>
            <div className="col-lg-4 custom-width d-flex">
              <div className="bg-danger text-white p-4 w-100 d-flex flex-column justify-content-center">
                <h4 className="mb-3 font-medium">Our Mission</h4>
                <p className="mb-0 font-medium">
                  To inspire and enable India’s student community to embrace entrepreneurship as a mindset and a career path –
                  through learning, mentorship, recognition, and opportunity
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

  );
};

export default StudentEntrepreneursSection;
