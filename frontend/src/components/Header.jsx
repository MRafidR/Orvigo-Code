import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import LeadFormModal from './LeadFormModal';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'AC Repair', path: '/ac-repair' },
    { name: 'Geyser', path: '/geyser-repair' },
    { name: 'Refrigerator', path: '/refrigerator-repair' },
    { name: 'Washing Machine', path: '/washing-machine-repair' },
    { name: 'Water Purifier', path: '/water-purifier-repair' }
  ];

  const openWhatsApp = () => {
    const message = encodeURIComponent('Hi, I need home appliance repair service in Bengaluru. Please contact me.');
    window.open(`https://wa.me/${contactInfo.whatsapp}?text=${message}`, '_blank');
  };

  return (
    <header className="nav-header">
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        width: '100%',
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        {/* Logo */}
        <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <div style={{
            width: '36px',
            height: '36px',
            background: 'var(--gradient-purple)',
            borderRadius: '8px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            fontWeight: '700',
            fontSize: '1.25rem'
          }}>
            O
          </div>
          <div>
            <div style={{ 
              fontSize: '1.25rem', 
              fontWeight: '700',
              color: 'var(--brand-purple)',
              lineHeight: '1'
            }}>
              ORVIGO
            </div>
            <div style={{ 
              fontSize: '0.65rem',
              color: 'var(--text-secondary)',
              fontStyle: 'italic',
              lineHeight: '1'
            }}>
              Solutions You Can Trust
            </div>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav style={{
          display: 'none',
          gap: '0.5rem',
          alignItems: 'center'
        }}
        className="desktop-nav"
        >
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              style={{
                color: location.pathname === link.path ? 'var(--text-primary)' : 'var(--text-muted)',
                textDecoration: 'none',
                fontSize: '0.9rem',
                fontWeight: location.pathname === link.path ? '600' : '500',
                padding: '0.5rem 0.75rem',
                borderRadius: '9999px',
                transition: 'all 0.2s ease',
                background: location.pathname === link.path ? 'var(--brand-purple-wash)' : 'transparent'
              }}
              onMouseEnter={(e) => {
                if (location.pathname !== link.path) {
                  e.target.style.background = 'rgba(0, 0, 0, 0.05)';
                  e.target.style.color = 'var(--text-primary)';
                }
              }}
              onMouseLeave={(e) => {
                if (location.pathname !== link.path) {
                  e.target.style.background = 'transparent';
                  e.target.style.color = 'var(--text-muted)';
                }
              }}
            >
              {link.name}
            </Link>
          ))}
          <button 
            onClick={openWhatsApp}
            className="btn-purple"
            style={{
              padding: '0.5rem 1.25rem',
              fontSize: '0.9rem',
              minHeight: '40px',
              marginLeft: '0.5rem'
            }}
          >
            Book Now
          </button>
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'transparent',
            border: 'none',
            cursor: 'pointer',
            padding: '0.5rem',
            color: 'var(--text-primary)'
          }}
          className="mobile-menu-btn"
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div style={{
          position: 'absolute',
          top: '100%',
          left: 0,
          right: 0,
          background: 'rgba(255, 255, 255, 0.98)',
          backdropFilter: 'blur(16px)',
          borderBottom: '1px solid var(--border-light)',
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
          padding: '1rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.5rem'
        }}>
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setIsMenuOpen(false)}
              style={{
                color: location.pathname === link.path ? 'var(--brand-purple)' : 'var(--text-primary)',
                textDecoration: 'none',
                fontSize: '1rem',
                fontWeight: location.pathname === link.path ? '600' : '500',
                padding: '0.75rem 1rem',
                borderRadius: '8px',
                transition: 'all 0.2s ease',
                background: location.pathname === link.path ? 'var(--brand-purple-wash)' : 'transparent'
              }}
            >
              {link.name}
            </Link>
          ))}
          <button 
            onClick={() => {
              openWhatsApp();
              setIsMenuOpen(false);
            }}
            className="btn-purple"
            style={{ marginTop: '0.5rem' }}
          >
            Book on WhatsApp
          </button>
        </div>
      )}

      <style>{`
        @media (min-width: 768px) {
          .desktop-nav {
            display: flex !important;
          }
          .mobile-menu-btn {
            display: none !important;
          }
        }
      `}</style>
    </header>
  );
};

export default Header;