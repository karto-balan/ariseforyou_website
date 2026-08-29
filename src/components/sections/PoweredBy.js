// // ========== IMPORTS ==========
// import React from 'react'
// import ContentsBorderImage from '../../assets/images/ARISE WEBSITE_microsite-18.png';
// import ArrowImage from '../../assets/images/ARISE WEBSITE_microsite-19.png';
// import Right from '../../assets/images/Right.svg'
// import '../../assets/styles/Poweredby.css'




// // Logos
// import Arise4uLogo from '../../assets/images/arise.png';
// import HCLTechLogo from '../../assets/images/hcltech.png';
// import CareerShaperLogo from '../../assets/images/career.png';
// import PearsonLogo from '../../assets/images/person.png';
// import Meitylogo from '../../assets/images/Meitylogo.png';



// // ========== COMPONENT ==========
// const PoweredBy = () => {

//   // ========== RENDER ==========
//   return (
//     <section className='howitworks'>
//       <div className='custom-padding'>
//         <div className='powered-container pt-5'>
//           <div className='howitworks-title-box mt-3 d-flex justify-content-center align-items-center'>
//             <article className='font-bold text-start fs-1 mb-0'>Powered By</article>
//           </div>
//           <div className='howitworks-title-box-two d-flex justify-content-center align-items-center'>
//             <div className='img-box w-100'>
//               <img src={ContentsBorderImage} alt='Contents Border Image' />
//             </div>
//           </div>

         
//           <div className="howitworks-carousel d-flex text-center w-100 mt-3">
//             <div className="col-14-4">
//               <div className='border-0 p-3'>
//                 <div className='d-flex justify-content-center align-items-center'>
              
//                    <img src={HCLTechLogo} alt="Arise4u Logo" className="logo" />
                 
//                 </div>
             
//               </div>
//             </div>
         
//             <div className="col-14-4">
//               <div className='border-0 p-3'>
//                 <div className='d-flex justify-content-center align-items-center'>
//                       <img src={CareerShaperLogo} alt="Arise4u Logo" className="logo" />
//                 </div>
             
//               </div>
//             </div>
       
//             <div className="col-14-4">
//               <div className='border-0 p-3'>
//                 <div className='d-flex justify-content-center align-items-center'>
//                    <div className='d-flex justify-content-center align-items-center'>
//                       <img src={PearsonLogo} alt="Arise4u Logo" className="logo" />
//                 </div>
//                 </div>
            
//               </div>
//             </div>


//                  <div className="col-14-4">
//               <div className='border-0 p-3'>
//                 <div className='d-flex justify-content-center align-items-center'>
//                       <img src={Meitylogo} alt="Arise4u Logo" className="logo" />
//                 </div>
             
//               </div>
//             </div>
//           </div>
//           <div className='howitworks-btn-box d-flex justify-content-center align-items-center py-5 mb-5'>
        
//           </div>
//         </div>

//       </div>
//     </section>
//   )

// }

// export default PoweredBy










// ========== IMPORTS ==========
import React from 'react';
import LandingPowerContentsBorderImage from '../../assets/images/ARISE WEBSITE_microsite-18.png';
import LandingPowerArrowImage from '../../assets/images/ARISE WEBSITE_microsite-19.png';
import LandingPowerRightArrow from '../../assets/images/Right.svg';
import '../../assets/styles/Poweredby.css'; // You'll need to update this CSS file as well

// Logos
import LandingPowerArise4uLogo from '../../assets/images/arise.png';
import LandingPowerHCLTechLogo from '../../assets/images/Hcl.svg';
import LandingPowerCareerShaperLogo from '../../assets/images/career.svg';
import LandingPowerPearsonLogo from '../../assets/images/pearson.svg';
import LandingPowerMeitylogo from '../../assets/images/meity.svg';

// ========== COMPONENT ==========
const PoweredBy = () => {
  // ========== RENDER ==========
  return (
    <section className='landing-power-section'>
      <div className='landing-power-custom-padding'>
        <div className='landing-power-container pt-5'>
          <div className='landing-power-title-box mt-3 d-flex justify-content-center align-items-center'>
            <article className='landing-power-font-bold landing-power-text-start landing-power-fs-1 landing-power-mb-0'>Powered By</article>
          </div>
          <div className='landing-power-title-box-two d-flex justify-content-center align-items-center'>
            <div className='landing-power-img-box w-100'>
              <img src={LandingPowerContentsBorderImage} alt='Contents Border Image' className='landing-power-border-image' />
            </div>
          </div>

          <div className='landing-power-carousel d-flex text-center w-100 mt-3'>
            <div className='landing-power-col-14-4'>
              <div className='landing-power-card border-0 p-3'>
                <div className='landing-power-logo-container d-flex justify-content-center align-items-center'>
                  <img src={LandingPowerHCLTechLogo} alt='HCLTech Logo' className='landing-power-logo' />
                </div>
              </div>
            </div>

            <div className='landing-power-col-14-4'>
              <div className='landing-power-card border-0 p-3'>
                <div className='landing-power-logo-container d-flex justify-content-center align-items-center'>
                  <img src={LandingPowerCareerShaperLogo} alt='Career Shaper Logo' className='landing-power-logo' />
                </div>
              </div>
            </div>

            <div className='landing-power-col-14-4'>
              <div className='landing-power-card border-0 p-3'>
                <div className='landing-power-logo-container d-flex justify-content-center align-items-center'>
                  <img src={LandingPowerPearsonLogo} alt='Pearson Logo' className='landing-power-logo' />
                </div>
              </div>
            </div>

            <div className='landing-power-col-14-4'>
              <div className='landing-power-card border-0 p-3'>
                <div className='landing-power-logo-container d-flex justify-content-center align-items-center'>
                  <img src={LandingPowerMeitylogo} alt='MeitY Startup Hub Logo' className='landing-power-logo' />
                </div>
              </div>
            </div>
          </div>
          <div className='landing-power-btn-box d-flex justify-content-center align-items-center py-5 mb-5'>
            {/* You can add a button here if needed, with landing-power- prefix */}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PoweredBy;