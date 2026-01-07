import React, { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { CheckCircle2, Phone, MessageCircle, Home } from 'lucide-react';
import { contactInfo, buildWhatsAppMessage } from '../mock';

const ThankYou = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const formData = location.state?.formData || {};

  const whatsappMessage = buildWhatsAppMessage(formData);
   
 window.open(`https://wa.me/${contactInfo.whatsapp}?text=${whatsappMessage}`, '_blank');
  // setTimeout(() => {
  //   console.log('test');
  //   window.open(`https://wa.me/${contactInfo.whatsapp}?text=${whatsappMessage}`);
  // },5500);

  useEffect(() => {
    // Redirect to home if no form data (direct access)
    if (!location.state?.formData) {
      const timer = setTimeout(() => {
        navigate('/');
      }, 3000);
      return () => clearTimeout(timer);
    } else {
       
    }
  }, [location.state, navigate]);

  const openWhatsApp = () => {
    const message = encodeURIComponent(
      `Hi, I just submitted a service request for ${formData.appliance}. ${formData.problem ? 'Issue: ' + formData.problem : ''}`
    );
    window.open(`https://wa.me/${contactInfo.whatsapp}?text=${message}`, '_blank');
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '2rem 1rem',
      background: 'var(--gradient-hero)'
    }}>
      <div style={{
        maxWidth: '600px',
        width: '100%',
        background: 'var(--bg-card)',
        borderRadius: '16px',
        padding: '3rem 2rem',
        boxShadow: '0 20px 60px rgba(0, 0, 0, 0.15)',
        textAlign: 'center'
      }}>
        {/* Success Icon */}
        <div style={{
          width: '80px',
          height: '80px',
          borderRadius: '50%',
          background: 'var(--accent-wash)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 1.5rem',
          animation: 'scaleIn 0.5s ease-out'
        }}>
          <CheckCircle2 size={48} color="var(--accent-text)" />
        </div>

        {/* Thank You Message */}
        <h1 style={{
          fontSize: 'clamp(1.75rem, 4vw, 2.5rem)',
          fontWeight: '700',
          color: 'var(--text-primary)',
          marginBottom: '1rem'
        }}>
          Thank You, {formData.name || 'Valued Customer'}!
        </h1>

        <p style={{
          fontSize: '1.125rem',
          color: 'var(--text-secondary)',
          marginBottom: '2rem',
          lineHeight: '1.6'
        }}>
          Your service request has been received successfully. Our Orvigo team will contact you shortly.
        </p>

        {/* Request Summary */}
        {formData.appliance && (
          <div style={{
            background: 'var(--bg-section)',
            borderRadius: '12px',
            padding: '1.5rem',
            marginBottom: '2rem',
            textAlign: 'left'
          }}>
            <h3 style={{
              fontSize: '1rem',
              fontWeight: '600',
              color: 'var(--text-primary)',
              marginBottom: '1rem'
            }}>
              Request Summary:
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>Service:</span>
                <span style={{ color: 'var(--text-primary)', fontSize: '0.95rem', fontWeight: '500' }}>
                  {formData.appliance} Repair
                </span>
              </div>
              {formData.phone && (
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>Your Phone:</span>
                  <span style={{ color: 'var(--text-primary)', fontSize: '0.95rem', fontWeight: '500' }}>
                    {formData.phone}
                  </span>
                </div>
              )}
              {formData.problem && (
                <div>
                  <span style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', display: 'block', marginBottom: '0.25rem' }}>Problem:</span>
                  <span style={{ color: 'var(--text-primary)', fontSize: '0.95rem' }}>
                    {formData.problem}
                  </span>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Contact Section */}
        <div style={{
          background: 'var(--brand-purple-wash)',
          borderRadius: '12px',
          padding: '1.5rem',
          marginBottom: '2rem'
        }}>
          <p style={{
            fontSize: '1rem',
            color: 'var(--text-primary)',
            marginBottom: '1rem',
            fontWeight: '500'
          }}>
            Need immediate assistance? Feel free to reach out:
          </p>
          
          <div style={{
            display: 'flex',
            gap: '1rem',
            justifyContent: 'center',
            flexWrap: 'wrap'
          }}>
            <button
              onClick={openWhatsApp}
              style={{
                background: '#25D366',
                color: 'white',
                border: 'none',
                borderRadius: '9999px',
                padding: '0.75rem 1.5rem',
                fontSize: '0.95rem',
                fontWeight: '600',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                transition: 'transform 0.2s ease',
                boxShadow: '0 2px 8px rgba(37, 211, 102, 0.3)'
              }}
              onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
              onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
            >
              <MessageCircle size={20} />
              WhatsApp Us
            </button>

            <a
              href={`tel:${contactInfo.phone}`}
              style={{
                background: 'var(--brand-purple)',
                color: 'white',
                border: 'none',
                borderRadius: '9999px',
                padding: '0.75rem 1.5rem',
                fontSize: '0.95rem',
                fontWeight: '600',
                cursor: 'pointer',
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                transition: 'transform 0.2s ease',
                boxShadow: '0 2px 8px rgba(139, 92, 246, 0.3)'
              }}
              onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
              onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
            >
              <Phone size={20} />
              Call Now
            </a>
          </div>

          <p style={{
            fontSize: '1rem',
            color: 'var(--brand-purple)',
            marginTop: '1rem',
            fontWeight: '600'
          }}>
            {contactInfo.phone}
          </p>
        </div>

        {/* Back to Home Button */}
        <button
          onClick={() => navigate('/')}
          className="btn-secondary"
          style={{
            width: '100%',
            maxWidth: '300px'
          }}
        >
          <Home size={20} />
          Back to Home
        </button>

        {/* Expected Response Time */}
        <p style={{
          fontSize: '0.875rem',
          color: 'var(--text-muted)',
          marginTop: '2rem'
        }}>
          Expected response time: Within 30 minutes
        </p>
      </div>

      <style>{`
        @keyframes scaleIn {
          from {
            transform: scale(0);
            opacity: 0;
          }
          to {
            transform: scale(1);
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
};

export default ThankYou;