import React from 'react';
import '../../assets/styles/AriseForYouSection.css';
import flower from '../../assets/images/flower.png';
import box from '../../assets/images/box.png';
import tech from '../../assets/images/teach.png';
import search from '../../assets/images/search.png';

const AriseForYouSection = () => {
  const items = [
    {
      icon: tech,
      text: 'Train students with a specially designed course in entrepreneurship and business fundamentals – The ESB Certification',
    },
    {
      icon: search,
      text: 'Identify the most promising young entrepreneurs through a national selection process',
    },
    {
      icon: box,
      text: 'Showcase their ideas and journeys on a powerful national platform',
      highlight: true,
    },
    {
      icon: flower,
      text: 'Celebrate the winners and give them the recognition, mentorship, and exposure they deserve',
    },
  ];

  return (
    <section className="arise-section-two">
      <h2 className="arise-title font-bold">What is ARISE FOR YOU<sup style={{
                  fontSize: '1.8em',
                  top: '0.1em',
                  position: 'relative'
                }}>™</sup></h2>
      <p className="arise-subtitle font-medium">
        Every student who becomes a part of ARISE FOR YOU™ walks away with more than just knowledge;
        they gain confidence, community, and a launchpad for their dreams.
      </p>
      <div className="arise-grid font-medium">
        {items.map((item, index) => (
          <div key={index} className={`arise-card ${item.highlight ? 'highlight-card' : ''}`}>
            <div className="arise-icon">
              <img src={item.icon} alt="icon" />
            </div>
            <p className="arise-text">{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default AriseForYouSection;
