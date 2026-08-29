import React from 'react';
import imageUrl from '../../assets/images/why.png'
import '../../assets/styles/WhyAttendSection.css';
const WhyAttendSection = () => {
  return (
    <section className="why-attend-container">
      <div className="left-panel">
        <div className="why-attend-box">
          <h2>Why Attend?</h2>
        </div>
        <img src={imageUrl} alt="People in a virtual webinar" className="content-image" />
      </div>

      <div className="right-panel">
        <h3 className="attention-heading font-bold">
          The world of work is changing - and it's changing fast.
        </h3>
        <p className="font-regular">
          Whether you’re launching your own startup or preparing to lead innovation within your
          organization, understanding how businesses operate is no longer optional - it’s essential.
        </p>
        <p className="font-regular">
          Our expert-led webinars and insightful blog posts are designed to help students, educators, and
          early-stage professionals understand how the ESB course delivers practical, real-world business skills
          that today’s economy demands.
        </p>
      </div>
    </section>
  );
};

export default WhyAttendSection;