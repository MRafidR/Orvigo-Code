import React from 'react';
import { Phone, MessageCircle } from 'lucide-react';
import { contactInfo } from '../mock';

const StickyButtons = () => {
  const openWhatsApp = () => {
    const message = encodeURIComponent('Hi, I need home appliance repair service in Bengaluru. Please contact me.');
    window.open(`https://wa.me/${contactInfo.whatsapp}?text=${message}`, '_blank');
  };

  const makeCall = () => {
    window.location.href = `tel:${contactInfo.phone}`;
  };

  return (
    <div className="sticky-buttons">
      <button
        onClick={openWhatsApp}
        className="sticky-btn whatsapp-btn"
        aria-label="WhatsApp"
        title="Chat on WhatsApp"
      >
        <MessageCircle size={28} color="white" />
      </button>
      <button
        onClick={makeCall}
        className="sticky-btn call-btn"
        aria-label="Call Now"
        title="Call Now"
      >
        <Phone size={28} color="white" />
      </button>
    </div>
  );
};

export default StickyButtons;