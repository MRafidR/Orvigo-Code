import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { services, whyChooseUs } from '../mock';
import { contactInfo } from '../mock';
import * as Icons from 'lucide-react';
import LeadFormModal from '../components/LeadFormModal';
import SEO from '../components/SEO';
import { ArrowRight, Star, CheckCircle2 } from 'lucide-react';

const Home = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div>
      <SEO 
        title="Best Home Appliance Repair Service Near Me | Orvigo"
        description="Expert doorstep appliance repair services for AC, fridge, geyser & more. Affordable pricing, certified technicians & same-day visits. Book Orvigo now!"
        canonical="/"
      />
      {/* Hero Section with Video Background */}
      <section style={{
        position: 'relative',
        minHeight: '90vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '8rem 1.5rem 4rem',
        overflow: 'hidden'
      }}>
        {/* Video Background */}
        <video
          autoPlay
          loop
          muted
          playsInline
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            zIndex: 0
          }}
        >
          <source src="/hero-video.mp4" type="video/mp4" />
        </video>

        {/* Dark Overlay for Text Readability */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: 'linear-gradient(to bottom, rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.6))',
          zIndex: 1
        }} />

        {/* Hero Content */}
        <div className="container" style={{ maxWidth: '900px', position: 'relative', zIndex: 2 }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            background: 'rgba(139, 92, 246, 0.9)',
            border: '1px solid var(--brand-purple)',
            borderRadius: '9999px',
            padding: '0.5rem 1rem',
            marginBottom: '1.5rem',
            fontSize: '0.9rem',
            color: 'white',
            fontWeight: '500',
            backdropFilter: 'blur(10px)'
          }}>
            <Star size={16} fill="white" />
            Trusted by 10,000+ Happy Customers in Bengaluru
          </div>

          <h1 className="heading-1" style={{ 
            marginBottom: '1rem',
            color: 'white',
            textShadow: '0 2px 10px rgba(0, 0, 0, 0.5)'
          }}>
            Professional Home Appliance Repair Services at Your Doorstep
          </h1>
          
          <p className="body-large" style={{ 
            color: 'white',
            marginBottom: '2rem',
            maxWidth: '700px',
            margin: '0 auto 2rem',
            textShadow: '0 1px 5px rgba(0, 0, 0, 0.5)'
          }}>
            AC • Geyser • Refrigerator • Washing Machine • Water Purifier • All Appliances
          </p>

          <div style={{
            display: 'flex',
            gap: '1rem',
            justifyContent: 'center',
            flexWrap: 'wrap',
            marginBottom: '2rem'
          }}>
            <button onClick={() => setIsModalOpen(true)} className="btn-primary">
              <Icons.Calendar size={20} />
              Book Now
            </button>
            <a href={`tel:${contactInfo.phone}`} className="btn-secondary" style={{
              background: 'rgba(255, 255, 255, 0.9)',
              backdropFilter: 'blur(10px)'
            }}>
              <Icons.Phone size={20} />
              Call Now
            </a>
          </div>

          {/* Trust badges */}
          <div style={{
            display: 'flex',
            gap: '2rem',
            justifyContent: 'center',
            flexWrap: 'wrap',
            fontSize: '0.9rem',
            color: 'white'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <CheckCircle2 size={18} color="#8FEC78" />
              <span style={{ textShadow: '0 1px 3px rgba(0, 0, 0, 0.5)' }}>Verified Technicians</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <CheckCircle2 size={18} color="#8FEC78" />
              <span style={{ textShadow: '0 1px 3px rgba(0, 0, 0, 0.5)' }}>Transparent Pricing</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <CheckCircle2 size={18} color="#8FEC78" />
              <span style={{ textShadow: '0 1px 3px rgba(0, 0, 0, 0.5)' }}>Service Warranty</span>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="section-spacing" style={{ background: 'var(--bg-page)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2 className="heading-2" style={{ marginBottom: '0.75rem' }}>
              Explore Our Repair Services
            </h2>
            <p className="body-medium" style={{ color: 'var(--text-secondary)' }}>
              Professional home appliance repairs across Bengaluru
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '1.5rem'
          }}>
            {services.map((service) => {
              const IconComponent = Icons[service.icon];
              return (
                <Link
                  key={service.id}
                  to={service.path}
                  className="service-card"
                  style={{ textDecoration: 'none' }}
                >
                  <div style={{
                    width: '100%',
                    height: '180px',
                    overflow: 'hidden',
                    borderRadius: '12px 12px 0 0'
                  }}>
                    <img
                      src={service.image}
                      alt={`${service.title} service in Bengaluru - Professional appliance repair`}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        transition: 'transform 0.3s ease'
                      }}
                      onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
                      onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
                    />
                  </div>
                  <div style={{ padding: '1.5rem' }}>
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.75rem',
                      marginBottom: '0.75rem'
                    }}>
                      <div style={{
                        width: '40px',
                        height: '40px',
                        borderRadius: '8px',
                        background: 'var(--brand-purple-wash)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'var(--brand-purple)'
                      }}>
                        {IconComponent && <IconComponent size={22} />}
                      </div>
                      <h3 style={{
                        fontSize: '1.25rem',
                        fontWeight: '600',
                        color: 'var(--text-primary)',
                        margin: 0
                      }}>
                        {service.title}
                      </h3>
                    </div>
                    <p style={{
                      fontSize: '0.95rem',
                      color: 'var(--text-secondary)',
                      marginBottom: '1rem'
                    }}>
                      {service.description}
                    </p>
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      color: 'var(--brand-purple)',
                      fontWeight: '500',
                      fontSize: '0.95rem'
                    }}>
                      Book Now <ArrowRight size={18} />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-spacing" style={{ background: 'var(--bg-section)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2 className="heading-2" style={{ marginBottom: '0.75rem' }}>
              Why Choose Orvigo for Your Home Repairs?
            </h2>
            <p className="body-medium" style={{ color: 'var(--text-secondary)' }}>
              Trusted by thousands of homes across Bengaluru
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '2rem'
          }}>
            {whyChooseUs.map((item, index) => {
              const IconComponent = Icons[item.icon];
              return (
                <div
                  key={index}
                  style={{
                    background: 'var(--bg-card)',
                    padding: '1.5rem',
                    borderRadius: '12px',
                    border: '1px solid var(--border-light)',
                    textAlign: 'center',
                    transition: 'all 0.2s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-4px)';
                    e.currentTarget.style.boxShadow = '0 8px 20px rgba(0, 0, 0, 0.1)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                >
                  <div style={{
                    width: '60px',
                    height: '60px',
                    borderRadius: '12px',
                    background: 'var(--accent-wash)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 1rem',
                    color: 'var(--accent-text)'
                  }}>
                    {IconComponent && <IconComponent size={28} />}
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
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="section-spacing" style={{ background: 'var(--bg-page)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2 className="heading-2" style={{ marginBottom: '0.75rem' }}>
              How Orvigo Works?
            </h2>
            <p className="body-medium" style={{ color: 'var(--text-secondary)' }}>
              Simple 4-step process to get your appliance fixed
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '2rem',
            maxWidth: '1000px',
            margin: '0 auto'
          }}>
            {[
              { step: '1', icon: 'MessageCircle', title: 'Contact Us', desc: 'Reach out via WhatsApp or call' },
              { step: '2', icon: 'ClipboardList', title: 'Share Problem', desc: 'Tell us what needs to be fixed' },
              { step: '3', icon: 'Truck', title: 'Technician Arrives', desc: 'Expert reaches within 30 minutes' },
              { step: '4', icon: 'CheckCircle2', title: 'Repair Done', desc: 'Same-day repair at your home' }
            ].map((item) => {
              const IconComponent = Icons[item.icon];
              return (
                <div key={item.step} style={{ textAlign: 'center', position: 'relative' }}>
                  <div style={{
                    width: '80px',
                    height: '80px',
                    borderRadius: '50%',
                    background: 'var(--gradient-purple)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 1rem',
                    color: 'white',
                    boxShadow: '0 4px 12px rgba(139, 92, 246, 0.3)'
                  }}>
                    {IconComponent && <IconComponent size={36} />}
                  </div>
                  <div style={{
                    position: 'absolute',
                    top: '10px',
                    right: '10px',
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    background: 'var(--accent-primary)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '1rem',
                    fontWeight: '700',
                    color: 'white'
                  }}>
                    {item.step}
                  </div>
                  <h3 style={{
                    fontSize: '1.15rem',
                    fontWeight: '600',
                    color: 'var(--text-primary)',
                    marginBottom: '0.5rem'
                  }}>
                    {item.title}
                  </h3>
                  <p style={{
                    fontSize: '0.95rem',
                    color: 'var(--text-secondary)'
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
      <section className="section-spacing" style={{ background: 'var(--bg-section)' }}>
        <div className="container" style={{ maxWidth: '600px' }}>
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <h2 className="heading-2" style={{ marginBottom: '0.75rem' }}>
              Get Instant Repair Service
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
              Fill the form and our technician will reach you in 30 minutes
            </p>
            <button 
              onClick={() => setIsModalOpen(true)}
              className="btn-purple"
              style={{ fontSize: '1.1rem' }}
            >
              <Icons.Calendar size={22} />
              Book Your Repair Now
            </button>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="section-spacing" style={{ background: 'var(--bg-page)' }}>
        <div className="container">
          <div style={{
            background: 'var(--gradient-hero)',
            borderRadius: '16px',
            padding: '3rem 2rem',
            textAlign: 'center'
          }}>
            <h2 className="heading-2" style={{ marginBottom: '1rem' }}>
              Trusted Home Repair Service in Bengaluru
            </h2>
            <p className="body-large" style={{ 
              color: 'var(--text-secondary)',
              marginBottom: '2rem',
              maxWidth: '700px',
              margin: '0 auto 2rem'
            }}>
              5-star customer satisfaction • Thousands of homes served • Genuine spare parts • Service warranty
            </p>
            <button onClick={() => setIsModalOpen(true)} className="btn-purple" style={{ fontSize: '1.1rem' }}>
              <Icons.Calendar size={22} />
              Book Your Repair Now
            </button>
          </div>
        </div>
      </section>

      {/* Lead Form Modal */}
      <LeadFormModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        serviceType="General Inquiry"
      />
    </div>
  );
};

export default Home;