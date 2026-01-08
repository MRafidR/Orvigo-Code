import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin } from 'lucide-react';
import { contactInfo, serviceAreas } from '../mock';

const Footer = () => {
  return (
    <footer style={{ 
      background: 'var(--bg-section)', 
      borderTop: '1px solid var(--border-light)',
      padding: '3rem 0 1rem'
    }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '2rem',
          marginBottom: '2rem'
        }}>
          {/* About */}
          <div>
            <div style={{ marginBottom: '1rem' }}>
              <h3 style={{ 
                fontSize: '1.5rem', 
                fontWeight: '700',
                color: 'var(--brand-purple)',
                marginBottom: '0.5rem'
              }}>
                ORVIGO
              </h3>
              <p style={{ 
                fontSize: '0.875rem',
                color: 'var(--text-secondary)',
                fontStyle: 'italic'
              }}>
                Solutions You Can Trust
              </p>
            </div>
            <p style={{ 
              fontSize: '0.95rem', 
              color: 'var(--text-secondary)',
              lineHeight: '1.6'
            }}>
              30-minute home appliance repair service in Bengaluru. 
              Verified technicians, transparent pricing, same-day repairs.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{ 
              fontSize: '1.1rem',
              fontWeight: '600',
              color: 'var(--text-primary)',
              marginBottom: '1rem'
            }}>
              Our Services
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {[
                { name: 'AC Repair', path: '/ac-repair-service' },
                { name: 'Geyser Repair', path: '/geyser-repair-service' },
                { name: 'Refrigerator Repair', path: '/refrigerator-repair-service' },
                { name: 'Washing Machine Repair', path: '/washing-machine-repair-service' },
                { name: 'Water Purifier Repair', path: '/water-purifier-repair-service' },
                { name: 'Other Appliances', path: '/other-appliances' }
              ].map((service) => (
                <li key={service.path} style={{ marginBottom: '0.5rem' }}>
                  <Link 
                    to={service.path}
                    style={{
                      color: 'var(--text-secondary)',
                      textDecoration: 'none',
                      fontSize: '0.95rem',
                      transition: 'color 0.2s'
                    }}
                    onMouseEnter={(e) => e.target.style.color = 'var(--brand-purple)'}
                    onMouseLeave={(e) => e.target.style.color = 'var(--text-secondary)'}
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 style={{ 
              fontSize: '1.1rem',
              fontWeight: '600',
              color: 'var(--text-primary)',
              marginBottom: '1rem'
            }}>
              Contact Us
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <a 
                href={`tel:${contactInfo.phone}`}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  color: 'var(--text-secondary)',
                  textDecoration: 'none',
                  fontSize: '0.95rem'
                }}
              >
                <Phone size={18} />
                {contactInfo.phone}
              </a>
              <a 
                href={`mailto:${contactInfo.email}`}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  color: 'var(--text-secondary)',
                  textDecoration: 'none',
                  fontSize: '0.95rem'
                }}
              >
                <Mail size={18} />
                {contactInfo.email}
              </a>
              <div style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '0.5rem',
                color: 'var(--text-secondary)',
                fontSize: '0.95rem'
              }}>
                <MapPin size={18} style={{ marginTop: '2px', flexShrink: 0 }} />
                <span>Serving all areas of Bengaluru</span>
              </div>
            </div>
          </div>

          {/* Service Areas */}
          <div>
            <h4 style={{ 
              fontSize: '1.1rem',
              fontWeight: '600',
              color: 'var(--text-primary)',
              marginBottom: '1rem'
            }}>
              Service Areas
            </h4>
            <div style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.5rem'
            }}>
              {serviceAreas.map((area) => (
                <span
                  key={area}
                  style={{
                    fontSize: '0.85rem',
                    color: 'var(--text-secondary)',
                    padding: '0.25rem 0.75rem',
                    background: 'var(--bg-card)',
                    border: '1px solid var(--border-light)',
                    borderRadius: '9999px'
                  }}
                >
                  {area}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div style={{
          borderTop: '1px solid var(--border-light)',
          paddingTop: '1.5rem',
          textAlign: 'center'
        }}>
          <p style={{
            fontSize: '0.875rem',
            color: 'var(--text-muted)',
            margin: 0
          }}>
            © {new Date().getFullYear()} Orvigo. All rights reserved. | 30-Minute Home Appliance Repair Service in Bengaluru
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;