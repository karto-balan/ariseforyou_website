import React from 'react';
import '../../assets/styles/ProgramsHero.css';

import backgroundImage from '../../assets/images/programsbanner1.webp';

import { ReactComponent as LearnIcon } from '../../assets/images/Learn.svg';
import { ReactComponent as CertifyIcon } from '../../assets/images/Certify.svg';
import { ReactComponent as BuildIcon } from '../../assets/images/Bulit.svg';

const IdeaToImpact = () => {
  return (
    <section className="idea-impact-section" style={{ backgroundImage: `url(${backgroundImage})` }}>
      <div className="left-content font-bold">
        <h2>
          How successful <br /> businesses go from <br />
          <span className="highlight">Idea to Impact.</span>
        </h2>
      </div>

      <div className="right-cards font-bold">
        <div className="card">
          <LearnIcon className="icon" />
          <span>Learn</span>
        </div>
        <div className="card">
          <CertifyIcon className="icon" />
          <span>Certify</span>
        </div>
        <div className="card">
          <BuildIcon className="icon" />
          <span>Build</span>
        </div>
      </div>
    </section>
  );
};

export default IdeaToImpact;
