import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../../assets/styles/BusinessChallenge.css';
import celebrationImage from '../../assets/images/ARISE WEBSITE_how-15.webp'; // NOTE: This is a placeholder path for the image asset.

const grantsData = [
  { qualifier: 'Top Business Pitch', amount: '10 Lakhs' },
  { qualifier: '1st Runner-Up', amount: '7 Lakhs' },
  { qualifier: '2nd Runner-Up', amount: '5 Lakhs' },
  { qualifier: '3rd Runner-Up', amount: '2 Lakhs' },
  { qualifier: '4th Runner-Up', amount: '2 Lakhs' },
];

const FundingGrants = () => {
  const navigate = useNavigate();

  return (
    <div className="funding-section-container">
      <div className="funding-content-wrapper">

        <header className="funding-header font-bold">
          <h1>Build your Future, Today - With ARISE FOR YOU™</h1>
          {/* <div className="funding-dotted-separator"></div> */}
          <div className="esb-help-separator font-regular" style={{ width: "50%" }}></div>
          <p className='font-regular'>
            You've learned the skills. You've earned the recognition. You've pitched the idea. Now it's time to WIN what matters - the funding to turn your vision into a venture.
            Start your entrepreneurship journey with the support you need to take your idea straight to market.
          </p>
        </header>

        <main className="funding-main-layout">
          <div className="grants-table">
            <div className="grants-table-header font-bold">Qualifier</div>
            <div className="grants-table-header font-bold">Grant Amount* (INR)</div>
            {grantsData.map((grant, index) => (
              <React.Fragment key={index}>
                <div className={`grants-table-cell font-regular qualifier-cell level-${index}`}>{grant.qualifier}</div>
                <div className={`grants-table-cell font-regular amount-cell level-${index}`}>{grant.amount}</div>
              </React.Fragment>
            ))}
          </div>
          {/* <div className="celebration-image" style={{ backgroundImage: `url(${celebrationImage})` }}></div> */}
        </main>

        <p className="grants-disclaimer font-regular">
          *Please note that all grants are subject to the T&Cs mentioned on the website.
        </p>

        <footer className="funding-cta-box">
          <p className="cta-text font-regular">
            Register for the ESB course and begin your journey toward becoming a changemaker.
            For questions or assistance, reach out to us at{" "}
            <a href="mailto:support@ariseforyou.com" style={{ color: "inherit", textDecoration: "none" }}>
              support@ariseforyou.com
            </a>
          </p>
          <button className="cta-button font-regular" onClick={() => navigate('/register')}>Start Now</button>
        </footer>

      </div>
    </div>
  );
};

export default FundingGrants;