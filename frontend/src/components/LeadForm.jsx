import React, { useState } from 'react';
import { submitLeadForm } from '../mock';
import { Loader2 } from 'lucide-react';

const LeadForm = ({ serviceType = 'General Inquiry' }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    appliance: serviceType,
    problem: ''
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
      setFormData({
        name: '',
        phone: '',
        appliance: serviceType,
        problem: ''
      });
    } catch (error) {
      setSubmitStatus({ type: 'error', message: 'Something went wrong. Please try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div style={{
      background: 'var(--bg-card)',
      border: '1px solid var(--border-light)',
      borderRadius: '12px',
      padding: '2rem',
      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)'
    }}>
      <h3 style={{
        fontSize: '1.5rem',
        fontWeight: '600',
        color: 'var(--text-primary)',
        marginBottom: '0.5rem'
      }}>
        Get Instant Quote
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
              <Loader2 size={20} className="animate-spin" style={{ animation: 'spin 1s linear infinite' }} />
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
  );
};

export default LeadForm;