import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, Loader2 } from 'lucide-react';
import { submitLeadForm } from '../mock';

const LeadFormModal = ({ isOpen, onClose, serviceType = 'General Inquiry', prefilledProblem = '' }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    appliance: serviceType,
    problem: prefilledProblem
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const result = await submitLeadForm(formData);
      setSubmitStatus({ type: 'success', message: result.message });
      
      // Navigate to thank you page with form data
      setTimeout(() => {
        onClose();
        navigate('/thank-you', { state: { formData } });
      }, 1000);
    } catch (error) {
      setSubmitStatus({ type: 'error', message: 'Something went wrong. Please try again.' });
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'rgba(0, 0, 0, 0.5)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 9999,
      padding: '1rem'
    }}
    onClick={onClose}
    >
      <div style={{
        background: 'var(--bg-card)',
        borderRadius: '16px',
        padding: '2rem',
        maxWidth: '500px',
        width: '100%',
        maxHeight: '90vh',
        overflowY: 'auto',
        position: 'relative',
        boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)'
      }}
      onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '1rem',
            right: '1rem',
            background: 'transparent',
            border: 'none',
            cursor: 'pointer',
            padding: '0.5rem',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'background 0.2s'
          }}
          onMouseEnter={(e) => e.target.style.background = 'rgba(0, 0, 0, 0.1)'}
          onMouseLeave={(e) => e.target.style.background = 'transparent'}
        >
          <X size={24} color="var(--text-secondary)" />
        </button>

        <h3 style={{
          fontSize: '1.5rem',
          fontWeight: '600',
          color: 'var(--text-primary)',
          marginBottom: '0.5rem',
          paddingRight: '2rem'
        }}>
          Book Your Repair Service
        </h3>
        <p style={{
          fontSize: '0.95rem',
          color: 'var(--text-secondary)',
          marginBottom: '1.5rem'
        }}>
          Fill the form and our technician will reach you in 30 minutes
        </p>

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '1rem' }}>
            <label style={{
              display: 'block',
              fontSize: '0.9rem',
              fontWeight: '500',
              color: 'var(--text-primary)',
              marginBottom: '0.5rem'
            }}>
              Your Name *
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="Enter your name"
              style={{
                width: '100%',
                padding: '0.75rem 1rem',
                border: '1px solid var(--border-light)',
                borderRadius: '8px',
                fontSize: '1rem',
                transition: 'border-color 0.2s',
                outline: 'none'
              }}
              onFocus={(e) => e.target.style.borderColor = 'var(--brand-purple)'}
              onBlur={(e) => e.target.style.borderColor = 'var(--border-light)'}
            />
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <label style={{
              display: 'block',
              fontSize: '0.9rem',
              fontWeight: '500',
              color: 'var(--text-primary)',
              marginBottom: '0.5rem'
            }}>
              Phone Number *
            </label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
              placeholder="+91 XXXXX XXXXX"
              pattern="[0-9+\s-]+"
              style={{
                width: '100%',
                padding: '0.75rem 1rem',
                border: '1px solid var(--border-light)',
                borderRadius: '8px',
                fontSize: '1rem',
                transition: 'border-color 0.2s',
                outline: 'none'
              }}
              onFocus={(e) => e.target.style.borderColor = 'var(--brand-purple)'}
              onBlur={(e) => e.target.style.borderColor = 'var(--border-light)'}
            />
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <label style={{
              display: 'block',
              fontSize: '0.9rem',
              fontWeight: '500',
              color: 'var(--text-primary)',
              marginBottom: '0.5rem'
            }}>
              Appliance Type *
            </label>
            <select
              name="appliance"
              value={formData.appliance}
              onChange={handleChange}
              required
              style={{
                width: '100%',
                padding: '0.75rem 1rem',
                border: '1px solid var(--border-light)',
                borderRadius: '8px',
                fontSize: '1rem',
                transition: 'border-color 0.2s',
                outline: 'none',
                background: 'white'
              }}
              onFocus={(e) => e.target.style.borderColor = 'var(--brand-purple)'}
              onBlur={(e) => e.target.style.borderColor = 'var(--border-light)'}
            >
              {formData.appliance && !['AC', 'Geyser', 'Refrigerator', 'Washing Machine', 'Water Purifier', 'Other'].includes(formData.appliance) && (
                <option value={formData.appliance}>{formData.appliance}</option>
              )}
              <option value="AC">Air Conditioner (AC)</option>
              <option value="Geyser">Geyser / Water Heater</option>
              <option value="Refrigerator">Refrigerator</option>
              <option value="Washing Machine">Washing Machine</option>
              <option value="Water Purifier">Water Purifier</option>
              <option value="Other">Other Appliance</option>
            </select>
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{
              display: 'block',
              fontSize: '0.9rem',
              fontWeight: '500',
              color: 'var(--text-primary)',
              marginBottom: '0.5rem'
            }}>
              Describe Your Problem
            </label>
            <textarea
              name="problem"
              value={formData.problem}
              onChange={handleChange}
              placeholder="Tell us what's wrong with your appliance"
              rows="3"
              style={{
                width: '100%',
                padding: '0.75rem 1rem',
                border: '1px solid var(--border-light)',
                borderRadius: '8px',
                fontSize: '1rem',
                transition: 'border-color 0.2s',
                outline: 'none',
                resize: 'vertical'
              }}
              onFocus={(e) => e.target.style.borderColor = 'var(--brand-purple)'}
              onBlur={(e) => e.target.style.borderColor = 'var(--border-light)'}
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="btn-purple"
            style={{
              width: '100%',
              opacity: isSubmitting ? 0.7 : 1
            }}
          >
            {isSubmitting ? (
              <>
                <Loader2 size={20} style={{ animation: 'spin 1s linear infinite' }} />
                Submitting...
              </>
            ) : (
              'Submit Request'
            )}
          </button>
        </form>

        {submitStatus && (
          <div style={{
            marginTop: '1rem',
            padding: '0.75rem 1rem',
            borderRadius: '8px',
            background: submitStatus.type === 'success' ? 'var(--accent-wash)' : '#FEE2E2',
            border: `1px solid ${submitStatus.type === 'success' ? 'var(--accent-primary)' : '#FCA5A5'}`,
            color: submitStatus.type === 'success' ? 'var(--accent-text)' : '#991B1B',
            fontSize: '0.9rem'
          }}>
            {submitStatus.message}
          </div>
        )}

        <style>{`
          @keyframes spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    </div>
  );
};

export default LeadFormModal;