import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import '../../assets/fonts/fonts.css';
import Modal from 'react-bootstrap/Modal';
import '../../assets/styles/modal.css';
import Arise4uBlackLogo from '../../assets/images/arise logo-01 1.svg';
import QRCodeFrame from '../../assets/images/Frame 3.svg';
import QRCodeImage from '../../assets/images/ARISEQR.png';
import qr from '../../assets/images/qr.jpeg'

const PaymentQRCodeModal= ({ id, onClose, show = false, onSubmit }) => {

  const handleUploadClick = () => {
    onSubmit();
  }

  return (
    <>
    <Modal show={show} onHide={onClose} backdrop="static" keyboard={false}>
        <Modal.Header>
          <div className="logo-box">
              <img
                src={Arise4uBlackLogo}
                alt="Arise4u Black Logo"
                className="arise4u-black-logo"
              />
            </div>
            <button
              type="button"
              className="btn-close1 font-bold fs-5"
              onClick={onClose}
            >
              X
            </button>
        </Modal.Header>
        <Modal.Body>
           <div className="popup-qrcode-title-box mt-minus-60 d-flex flex-column justify-content-center align-items-center">
              <img
                src={QRCodeFrame}
                alt="QR Code Frame"
                className="popup-qr_code-frame"
              />
              <p className="font-bold text-center fs-4 mb-3">
                <span className="txt-blue">Scan QR Code</span>
              </p>
              <img
                src={qr}
                alt="QR Code Image"
                className="popup-qr_code-img"
              />
              <p className="font-bold text-center fs-2 mb-0">
                Pay <span className="txt-blue">Rs. 2,990/- (incl GST)</span>
              </p>
              <p className="font-bold text-center fs-2 mb-0 mt-minus-10">
                Backed by industry leaders. Built for impact.
              </p>
            </div>
            <div className="popup-qrcode-btn-box d-flex justify-content-center align-items-center pt-3 pb-5">
              <div
                className="btn-design d-flex justify-content-center align-items-center cursor-pointer"
                onClick={handleUploadClick}
              >
                <p className="mb-0 txt-white font-regular-four fs-5 cursor-pointer">Next</p>
                <svg
                  className="ms-2"
                  width="20"
                  height="20"
                  data-name="Layer 1"
                  fill="white"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 16 16"
                >
                  <path d="M4.38 12.19 8.57 8 4.38 3.81l1.53-1.52L11.62 8l-5.71 5.71-1.53-1.52z" />
                </svg>
              </div>
            </div>
        </Modal.Body>
      </Modal>
    </>
  );
};

export default PaymentQRCodeModal;






