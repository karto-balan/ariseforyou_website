import React from 'react';
import Modal from 'react-bootstrap/Modal';
import { useNavigate } from 'react-router-dom';
import PopupImage from '../../assets/images/HomePageModal1.png';
import './HomePageModal.css'; 

const HomePageModal = ({ show = false, onClose }) => {
  const navigate = useNavigate();

  const handleGoBack = () => {
    navigate('/register');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <Modal
      show={show}
      onHide={onClose}
      backdrop="static"
      keyboard={false}
      centered
      dialogClassName="custom-popup-modal"
    >
      <div className="popup-image-wrapper">
        <button type="button" onClick={onClose} className="close-btn">
          ✕
        </button>

        {/* Full Background Image */}
        <img src={PopupImage} alt="Popup" className="popup-image" />

        {/* ENROLL NOW Button */}
        <button onClick={handleGoBack} className="enroll-btn">
          ENROLL NOW
        </button>
      </div>
    </Modal>
  );
};

export default HomePageModal;