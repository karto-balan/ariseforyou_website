
// import React, { useState } from 'react';
// import 'bootstrap/dist/css/bootstrap.min.css';
// import '../../assets/fonts/fonts.css';
// import Modal from 'react-bootstrap/Modal';
// import '../../assets/styles/modal.css';
// import Arise4uBlackLogo from '../../assets/images/arise logo-01 1.svg';
// import axios from 'axios';

// const PayNowModal = ({ id, onClose, show = false, onSubmit, studentId }) => {
//   const [loading, setLoading] = useState(false);

//   const params = new URLSearchParams(window.location.search);
// const discount = params.get("discount") === "true";


//   const handlePayNow = async () => {
//     setLoading(true);
//     try {
//       const { data } = await axios.post(
//        // "https://prodapi.ariseforyou.com/api/payment/initiate-payment",
//          "http://localhost:8000/api/payment/initiate-payment",
//         // "https://devapi.ariseforyou.com/api/payment/initiate-payment",
//         { studentId,discount }
//       );

//       // Create a form dynamically
//       const form = document.createElement('form');
//       form.method = 'POST';
//       form.action = data.payuUrl;

//       // Add payload fields to the form
//       Object.keys(data.payload).forEach((key) => {
//         const input = document.createElement('input');
//         input.type = 'hidden';
//         input.name = key;
//         input.value = data.payload[key];
//         form.appendChild(input);
//       });

//       // Append form to document and submit
//       document.body.appendChild(form);
//       form.submit();
//     } catch (error) {
//       console.error("Payment initiation failed:", error);
//       alert("Failed to initiate payment");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <Modal show={show} onHide={onClose} backdrop="static" keyboard={false}>
//       <Modal.Header>
//         <div className="logo-box">
//           <img
//             src={Arise4uBlackLogo}
//             alt="Arise4u Black Logo"
//             className="arise4u-black-logo"
//           />
//         </div>
//         <button
//           type="button"
//           className="btn-close1 font-bold fs-5"
//           onClick={onClose}
//         >
//           X
//         </button>
//       </Modal.Header>
//       <Modal.Body>
//         <div className="popup-qrcode-title-box mt-minus-60 d-flex flex-column justify-content-center align-items-center">

//           <p className="font-bold text-center fs-2 mb-0 mt-20">
//             Your learning journey is about to begin!<br />
//             To unlock your learning experience, please
//           </p>
//           <p className="font-bold text-center fs-2 mb-0">
//             {/* Pay <span className="txt-blue">Rs. 2,990/- (incl GST)</span> */}

//             Pay <span className="txt-blue">
//   Rs. {discount ? "750" : "2,990"}/- (incl GST)
// </span>
//           </p>
//         </div>
//         <div className="popup-qrcode-btn-box d-flex flex-column justify-content-center align-items-center pt-3 pb-5">
//           <div
//             className="btn-design d-flex justify-content-center align-items-center cursor-pointer"
//             onClick={handlePayNow}
//             disabled={loading}
//           >
//             <p className="mb-0 txt-white font-regular-four fs-5 cursor-pointer">
//               {loading ? "Processing..." : "Pay Now"}
//             </p>
//             <svg
//               className="ms-2"
//               width="20"
//               height="20"
//               data-name="Layer 1"
//               fill="white"
//               xmlns="http://www.w3.org/2000/svg"
//               viewBox="0 0 16 16"
//             >
//               <path d="M4.38 12.19 8.57 8 4.38 3.81l1.53-1.52L11.62 8l-5.71 5.71-1.53-1.52z" />
//             </svg>
//           </div>

//           {/* New text below Pay Now button */}
//           <p className='font-bold'
//             style={{
//               fontSize: "20px",
//               textAlign: "center",
//               marginTop: "10px",
//               maxWidth: "650px",
//               lineHeight: "1.4",
//             }}
//           >
//             Convenience charges will apply on all payments done via Net Banking / Credit Card and other modes
//             <br />
//             <span className='font-bold fs-4 mb-0 mt-20'>UPI transfers / payments are free</span>
//           </p>
//         </div>

//       </Modal.Body>
//     </Modal>
//   );
// };

// export default PayNowModal;










import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "../../assets/fonts/fonts.css";
import Modal from "react-bootstrap/Modal";
import "../../assets/styles/modal.css";
import Arise4uBlackLogo from "../../assets/images/arise logo-01 1.svg";
import axios from "axios";

const PayNowModal = ({ id, onClose, show = false, studentId }) => {
  const [loading, setLoading] = useState(false);

 //  const baseUrl = "http://localhost:8000/api";
// const baseUrl = "https://devapi.ariseforyou.com/api";
 const baseUrl = "https://prodapi.ariseforyou.com/api" 
  

 // ---------------------------------------------
  // SECURE DISCOUNT CHECK (NO setDiscount NEEDED)
  // ---------------------------------------------
  const DISCOUNT_HASH = "ZGlzY291bnQtMjAyNS1zZWNyZXQ=";

  const key = new URLSearchParams(window.location.search).get("discount");
  const discount = key === DISCOUNT_HASH; // final flag to use everywhere

  useEffect(() => {
  const script = document.createElement("script");
  script.src = "https://checkout.razorpay.com/v1/checkout.js";
  script.async = true;
  script.onload = () => {
    console.log("Razorpay script loaded successfully");
  };
  script.onerror = () => {
    console.error("Failed to load Razorpay script");
  };
  document.body.appendChild(script);
}, []);




  // ---------------------------------------------------------------------
  // HANDLE PAYU PAYMENT  → /initiate-payment
  // ---------------------------------------------------------------------
  const handlePayUPayment = async () => {
    try {
      const { data } = await axios.post(
        `${baseUrl}/payment/initiate-payment`,
        { studentId }
      );

      const form = document.createElement("form");
      form.method = "POST";
      form.action = data.payuUrl;

      Object.keys(data.payload).forEach((key) => {
        const input = document.createElement("input");
        input.type = "hidden";
        input.name = key;
        input.value = data.payload[key];
        form.appendChild(input);
      });

      document.body.appendChild(form);
      form.submit();
    } catch (error) {
      console.error("PayU initiation failed:", error);
      alert("Payment initiation failed");
    }
  };

  // ---------------------------------------------------------------------
  //  HANDLE RAZORPAY PAYMENT → /create-order-razorpay
  // ---------------------------------------------------------------------
const handleRazorpayPayment = async () => {
  try {
    if (!window.Razorpay) {
      alert("Payment service not loaded. Please try again.");
      return;
    }

    const { data } = await axios.post(
      `${baseUrl}/payment/create-order-razorpay`,
      { studentId }
    );

    const { key, order, student } = data;

    const options = {
      key,
      amount: order.amount,
      currency: "INR",
      name: "Arise For You",
      description: "Registration Fee",
      order_id: order.id,
      prefill: {
        name: student.name,
        email: student.email,
        contact: student.phone,
      },
  
      handler: function (response) {
  window.location.href =
   `${baseUrl}/payment/verify-payment-razorpay?` +
    `razorpay_order_id=${response.razorpay_order_id}&` +
    `razorpay_payment_id=${response.razorpay_payment_id}&` +
    `razorpay_signature=${response.razorpay_signature}`;
},
      theme: { color: "#3399cc" },
    };

    const razorpay = new window.Razorpay(options);
    razorpay.open();
  } catch (error) {
    console.error("Razorpay initiation failed:", error);
    alert("Failed to start Razorpay payment");
  }
};


  // ---------------------------------------------------------------------
  //  MAIN CONTROLLER — DECIDE PAYMENT GATEWAY
  // ---------------------------------------------------------------------
  const handlePayNow = async () => {
    setLoading(true);

    if (discount) {
      await handleRazorpayPayment(); // ₹750
    } else {
      await handlePayUPayment(); // ₹2990
    }

    setLoading(false);
  };

  return (
    <Modal show={show} onHide={onClose} backdrop="static" keyboard={false}>
      <Modal.Header>
        <div className="logo-box">
          <img
            src={Arise4uBlackLogo}
            alt="Arise4u Black Logo"
            className="arise4u-black-logo"
          />
        </div>
        <button type="button" className="btn-close1" onClick={onClose}>
          X
        </button>
      </Modal.Header>

      <Modal.Body>
        <div className="popup-qrcode-title-box mt-minus-60 d-flex flex-column justify-content-center align-items-center">
          <p className="font-bold text-center fs-2 mb-0 mt-20">
            Your learning journey is about to begin! <br /> Please complete your
            payment:
          </p>

          <p className="font-bold text-center fs-2 mb-0">
            Pay{" "}
            <span className="txt-blue">
              Rs. {discount ? "750" : "2,990"}/- (incl GST)
            </span>
          </p>
        </div>

        <div className="popup-qrcode-btn-box d-flex flex-column justify-content-center align-items-center pt-3 pb-5">
          <div
            className="btn-design d-flex justify-content-center align-items-center cursor-pointer"
            onClick={handlePayNow}
            disabled={loading}
          >
            <p className="mb-0 txt-white font-regular-four fs-5">
              {loading ? "Processing..." : "Pay Now"}
            </p>
          </div>

          <p
            className="font-bold"
            style={{
              fontSize: "20px",
              textAlign: "center",
              marginTop: "10px",
              lineHeight: "1.4",
            }}
          >
            Convenience charges apply for Net Banking / Credit Card <br />
            <span className="font-bold fs-4">UPI is FREE</span>
          </p>
        </div>
      </Modal.Body>
    </Modal>
  );
};

export default PayNowModal;
