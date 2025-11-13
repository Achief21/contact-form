import React from "react";
import SuccessIcon from '../assets/images/icon-success-check.svg';

const SuccessModal = ({ show, onClose }) => {
  if (!show) return null;
  return (
    <div
      className="fixed inset-10 flex justify-center items-start"
      onClick={onClose}
    >
      <div
        className="bg-gray-900 rounded-xl shadow-lg p-5 w-md text-center relative mt-10 animate-fadeIn"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 mb-2">
          <img src={SuccessIcon} alt="success icon" className="w-6 h-6" />
          <h2 className="text-xl font-semibold text-white">
            Message Sent!
          </h2>
        </div>

        <p className="mb-6 text-gray-300 text-left">
          Thanks for completing the form. We’ll be in touch soon!
        </p>
      </div>
    </div>
  );
};

export default SuccessModal;