import React from 'react';
import Button from './Button';

const Modal = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-x-hidden overflow-y-auto outline-none focus:outline-none bg-black/80 backdrop-blur-sm">
      <div className="relative w-auto max-w-3xl mx-auto my-6">
        <div className="relative flex flex-col w-full bg-gray-900 border border-gray-700 rounded-2xl shadow-2xl outline-none focus:outline-none">
          {/* Header */}
          <div className="flex items-start justify-between p-5 border-b border-gray-800 rounded-t">
            <h3 className="text-2xl font-semibold text-white">
              {title}
            </h3>
            <button
              className="p-1 ml-auto bg-transparent border-0 text-white opacity-70 float-right text-3xl leading-none font-semibold outline-none focus:outline-none hover:opacity-100"
              onClick={onClose}
            >
              ×
            </button>
          </div>
          {/* Body */}
          <div className="relative p-6 flex-auto text-gray-300">
            {children}
          </div>
          {/* Footer */}
          <div className="flex items-center justify-end p-6 border-t border-gray-800 rounded-b">
            <Button variant="secondary" onClick={onClose} className="mr-3">
              Close
            </Button>
            {/* Action button would act as a child usually, or passed as prop */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Modal;
