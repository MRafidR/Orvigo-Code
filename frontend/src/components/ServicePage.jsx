import React, { useState } from 'react';
import { serviceDetails, contactInfo } from '../mock';
import * as Icons from 'lucide-react';
import LeadFormModal from '../components/LeadFormModal';
import { Phone, CheckCircle2 } from 'lucide-react';

const ServicePage = ({ serviceKey, heroImage, seoHeadings = {} }) => {
  const service = serviceDetails[serviceKey];
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProblem, setSelectedProblem] = useState('');
  
  const openLeadForm = (problem = '') => {
    setSelectedProblem(problem);
    setIsModalOpen(true);
  };

  if (!service) return <div>Service not found</div>;

  // Use SEO headings if provided, otherwise fall back to defaults
  const h1Text = seoHeadings.h1 || service.title;
  const h2ProblemsText = seoHeadings.h2Problems || 'Common Problems We Fix';
  const h2ServicesText = seoHeadings.h2Services || `Why Choose Our ${service.title} Service?`;
  const h2BrandsText = seoHeadings.h2Brands;

  return (
    <div>
      {/* Hero Section */}
      <section style={{
        background: 'var(--gradient-hero)',
        paddingTop: '6rem',
        paddingBottom: '3rem',
        textAlign: 'center'
      }}>
        <div className="container" style={{ maxWidth: '900px' }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            background: 'var(--accent-wash)',
            border: '1px solid var(--accent-primary)',
            borderRadius: '9999px',
            padding: '0.5rem 1rem',
            marginBottom: '1.5rem',
            fontSize: '0.9rem',
            color: 'var(--accent-text)',
            fontWeight: '500'
          }}>
            <Icons.Clock size={16} />
            30-Minute Response Time in Bengaluru
          </div>

          <h1 className="heading-1" style={{ marginBottom: '0.75rem' }}>
            {h1Text}
          </h1>
          
          <p className="body-large" style={{ 
            color: 'var(--text-secondary)',
            marginBottom: '2rem'
          }}>
            {service.subtitle}
          </p>

          <div style={{
            display: 'flex',
            gap: '1rem',
            justifyContent: 'center',
            flexWrap: 'wrap'
          }}>
            <button 
              onClick={() => openLeadForm()} 
              className="btn-primary"
            >
              <Icons.Calendar size={20} />
              Book Now
            </button>
            <a href={`tel:${contactInfo.phone}`} className="btn-secondary">
              <Phone size={20} />
              Call Now
            </a>
          </div>
        </div>
      </section>

      {/* Hero Image */}
      {heroImage && (
        <section style={{ margin: '0 auto', maxWidth: '1200px', padding: '2rem 1.5rem' }}>
          <div style={{
            borderRadius: '16px',
            overflow: 'hidden',
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.12)',
            maxHeight: '400px'
          }}>
            <img 
              src={heroImage}
              alt={`${h1Text} - Professional technician servicing appliance at home`}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover'
              }}
            />
          </div>
        </section>
      )}

      {/* Common Problems Section */}
      <section className="section-spacing" style={{ background: 'var(--bg-page)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2 className="heading-2" style={{ marginBottom: '0.75rem' }}>
              {h2ProblemsText}
            </h2>
            <p className="body-medium" style={{ color: 'var(--text-secondary)' }}>
              Expert solutions for all {service.title.toLowerCase()} issues
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '1.5rem',
            maxWidth: '900px',
            margin: '0 auto'
          }}>
            {service.problems.map((problem, index) => {
              const IconComponent = Icons[problem.icon];
              return (
                <div
                  key={index}
                  onClick={() => openLeadForm(problem.text)}
                  style={{
                    background: 'var(--bg-card)',
                    padding: '1.5rem',
                    borderRadius: '12px',
                    border: '1px solid var(--border-light)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1rem',
                    transition: 'all 0.2s ease',
                    cursor: 'pointer'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = 'var(--brand-purple)';
                    e.currentTarget.style.transform = 'translateY(-2px)';
                    e.currentTarget.style.boxShadow = '0 4px 12px rgba(139, 92, 246, 0.2)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'var(--border-light)';
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                >
                  <div style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '10px',
                    background: 'var(--brand-purple-wash)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--brand-purple)',
                    flexShrink: 0
                  }}>
                    {IconComponent && <IconComponent size={24} />}
                  </div>
                  <span style={{
                    fontSize: '1rem',
                    fontWeight: '500',
                    color: 'var(--text-primary)'
                  }}>
                    {problem.text}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Brands We Service - For all services with brands */}
      {service.brands && h2BrandsText && (
        <section className="section-spacing" style={{ background: 'var(--bg-page)' }}>
          <div className="container">
            <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
              <h2 className="heading-2" style={{ marginBottom: '0.75rem' }}>
                {h2BrandsText}
              </h2>
              <p className="body-medium" style={{ color: 'var(--text-secondary)' }}>
                We service all major brands with genuine parts and expert technicians
              </p>
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
              gap: '1.5rem',
              maxWidth: '1000px',
              margin: '0 auto'
            }}>
              {service.brands.map((brand, index) => {
                const brandName = typeof brand === 'string' ? brand : brand.name;
                const brandLogo = typeof brand === 'string' ? null : brand.logo;
                const firstLetter = brandName.charAt(0).toUpperCase();
                
                return (
                  <div
                    key={index}
                    style={{
                      background: 'var(--bg-card)',
                      borderRadius: '12px',
                      border: '1px solid var(--border-light)',
                      overflow: 'hidden',
                      transition: 'all 0.3s ease',
                      cursor: 'pointer',
                      boxShadow: '0 2px 8px rgba(0, 0, 0, 0.06)'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-6px)';
                      e.currentTarget.style.boxShadow = '0 8px 24px rgba(0, 0, 0, 0.12)';
                      e.currentTarget.style.borderColor = 'var(--brand-purple)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.06)';
                      e.currentTarget.style.borderColor = 'var(--border-light)';
                    }}
                  >
                    {/* Brand Logo */}
                    <div style={{
                      background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)',
                      height: '100px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      padding: '1rem',
                      position: 'relative'
                    }}>
                      {brandLogo ? (
                        <img
                          src={brandLogo}
                          alt={`${brandName} logo`}
                          style={{
                            maxWidth: '100%',
                            maxHeight: '80px',
                            objectFit: 'contain',
                            transition: 'all 0.3s ease'
                          }}
                          onError={(e) => {
                            e.target.style.display = 'none';
                            e.target.nextSibling.style.display = 'flex';
                          }}
                          onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
                          onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
                        />
                      ) : null}
                      <div style={{
                        width: '70px',
                        height: '70px',
                        borderRadius: '12px',
                        background: 'linear-gradient(135deg, var(--brand-purple), var(--accent-primary))',
                        display: brandLogo ? 'none' : 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '2rem',
                        fontWeight: '700',
                        color: 'white',
                        textShadow: '0 2px 4px rgba(0, 0, 0, 0.2)',
                        position: brandLogo ? 'absolute' : 'relative',
                        top: brandLogo ? '50%' : 'auto',
                        left: brandLogo ? '50%' : 'auto',
                        transform: brandLogo ? 'translate(-50%, -50%)' : 'none'
                      }}>
                        {firstLetter}
                      </div>
                    </div>
                    
                    {/* Brand Name */}
                    <div style={{
                      padding: '1rem',
                      textAlign: 'center',
                      background: 'var(--bg-card)',
                      borderTop: '1px solid var(--border-light)'
                    }}>
                      <span style={{
                        fontSize: '1.05rem',
                        fontWeight: '600',
                        color: 'var(--text-primary)',
                        display: 'block'
                      }}>
                        {brandName}
                      </span>
                      <span style={{
                        fontSize: '0.75rem',
                        color: 'var(--text-muted)',
                        display: 'block',
                        marginTop: '0.25rem'
                      }}>
                        Authorized Service
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Why Choose Us for This Service */}
      <section className="section-spacing" style={{ background: 'var(--bg-section)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2 className="heading-2" style={{ marginBottom: '0.75rem' }}>
              {h2ServicesText}
            </h2>
            <p className="body-medium" style={{ color: 'var(--text-secondary)' }}>
              Professional and reliable service you can trust
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '2rem'
          }}>
            {[
              { icon: 'Clock', title: 'Same-Day Service', desc: '30-minute response time, most repairs completed same day' },
              { icon: 'Award', title: 'Experienced Technicians', desc: 'Trained professionals with years of expertise' },
              { icon: 'IndianRupee', title: 'Transparent Pricing', desc: 'No hidden charges, upfront and affordable rates' },
              { icon: 'Package', title: 'Genuine Spare Parts', desc: 'Only authentic parts used for lasting repairs' },
              { icon: 'Shield', title: 'Service Warranty', desc: 'All repairs backed by service warranty' },
              { icon: 'MapPin', title: 'Local Bengaluru Service', desc: 'Serving all areas across Bengaluru' }
            ].map((item, index) => {
              const IconComponent = Icons[item.icon];
              return (
                <div
                  key={index}
                  style={{
                    background: 'var(--bg-card)',
                    padding: '1.5rem',
                    borderRadius: '12px',
                    border: '1px solid var(--border-light)'
                  }}
                >
                  <div style={{
                    width: '56px',
                    height: '56px',
                    borderRadius: '12px',
                    background: 'var(--accent-wash)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '1rem',
                    color: 'var(--accent-text)'
                  }}>
                    {IconComponent && <IconComponent size={26} />}
                  </div>
                  <h3 style={{
                    fontSize: '1.1rem',
                    fontWeight: '600',
                    color: 'var(--text-primary)',
                    marginBottom: '0.5rem'
                  }}>
                    {item.title}
                  </h3>
                  <p style={{
                    fontSize: '0.95rem',
                    color: 'var(--text-secondary)',
                    lineHeight: '1.5'
                  }}>
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Lead Form Section */}
      <section className="section-spacing" style={{ background: 'var(--bg-page)' }}>
        <div className="container" style={{ maxWidth: '600px' }}>
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <h2 className="heading-2" style={{ marginBottom: '0.75rem' }}>
              Get Instant {service.title}
            </h2>
            <p className="body-medium" style={{ color: 'var(--text-secondary)' }}>
              Technician at your doorstep in 30 minutes
            </p>
          </div>
          <div style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border-light)',
            borderRadius: '12px',
            padding: '3rem 2rem',
            textAlign: 'center',
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)'
          }}>
            <p style={{
              fontSize: '1.1rem',
              color: 'var(--text-secondary)',
              marginBottom: '1.5rem'
            }}>
              Click to book your repair service now
            </p>
            <button 
              onClick={() => openLeadForm()}
              className="btn-purple"
              style={{ fontSize: '1.1rem' }}
            >
              <Icons.Calendar size={22} />
              Book Repair Now
            </button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-spacing" style={{ background: 'var(--bg-section)' }}>
        <div className="container">
          <div style={{
            background: 'var(--gradient-purple)',
            borderRadius: '16px',
            padding: '3rem 2rem',
            textAlign: 'center',
            color: 'white'
          }}>
            <h2 style={{
              fontSize: 'clamp(1.75rem, 4vw, 2.5rem)',
              fontWeight: '600',
              marginBottom: '1rem',
              color: 'white'
            }}>
              Need Immediate {service.title}?
            </h2>
            <p style={{ 
              fontSize: 'clamp(1rem, 2vw, 1.125rem)',
              marginBottom: '2rem',
              maxWidth: '700px',
              margin: '0 auto 2rem',
              opacity: '0.95'
            }}>
              Our expert technicians are ready to help. Contact us now for fast and reliable service.
            </p>
            <div style={{
              display: 'flex',
              gap: '1rem',
              justifyContent: 'center',
              flexWrap: 'wrap'
            }}>
              <button 
                onClick={() => openLeadForm()}
                style={{
                  background: 'white',
                  color: 'var(--brand-purple)',
                  border: 'none',
                  borderRadius: '9999px',
                  padding: '14px 28px',
                  fontFamily: 'system-ui, sans-serif',
                  fontWeight: '600',
                  fontSize: '1rem',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  minHeight: '48px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px'
                }}
                onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
                onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
              >
                <Icons.Calendar size={20} />
                Book Now
              </button>
              <a 
                href={`tel:${contactInfo.phone}`}
                style={{
                  background: 'transparent',
                  color: 'white',
                  border: '2px solid white',
                  borderRadius: '9999px',
                  padding: '14px 28px',
                  fontFamily: 'system-ui, sans-serif',
                  fontWeight: '600',
                  fontSize: '1rem',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  minHeight: '48px',
                  textDecoration: 'none',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px'
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = 'white';
                  e.target.style.color = 'var(--brand-purple)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = 'transparent';
                  e.target.style.color = 'white';
                }}
              >
                <Phone size={20} />
                Call: {contactInfo.phone}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Lead Form Modal */}
      <LeadFormModal 
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedProblem('');
        }}
        serviceType={service.title}
        prefilledProblem={selectedProblem}
      />
    </div>
  );
};

export default ServicePage;