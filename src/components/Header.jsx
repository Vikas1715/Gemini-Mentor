import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import logo from '../assets/logo.png';

export default function Header({ onAuthClick }) {
  const navigate = useNavigate();
  const [activeLink, setActiveLink] = useState('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { id: 'features', label: 'Features', href: '#features' },
    { id: 'about', label: 'About', href: '#about' }
  ];

  return (
    <header style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: 'clamp(12px, 3vw, 20px) clamp(20px, 5vw, 50px)',
      backgroundColor: '#ffffff',
      boxShadow: '0 4px 20px rgba(102, 126, 234, 0.1)',
      position: 'sticky',
      top: 0,
      zIndex: 100,
      borderBottom: '1px solid rgba(102, 126, 234, 0.1)'
    }}>
      {/* Logo */}
      <div 
        style={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: '12px', 
          cursor: 'pointer',
          transition: 'transform 0.3s',
          flex: '0 0 auto'
        }}
        onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
        onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
        onClick={() => navigate('/')}
      >
        <img src={logo} alt="Gemini AI" style={{ height: 'clamp(35px, 6vw, 50px)' }} />
        <h2 style={{ 
          margin: 0, 
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          fontSize: 'clamp(18px, 4vw, 26px)',
          fontWeight: '800',
          letterSpacing: '-0.5px'
        }}>
          Gemini AI
        </h2>
      </div>

      {/* Hamburger Menu for Mobile */}
      <button
        onClick={() => setIsMenuOpen(!isMenuOpen)}
        style={{
          display: 'none',
          backgroundColor: 'transparent',
          border: 'none',
          fontSize: '24px',
          cursor: 'pointer',
          '@media (max-width: 768px)': {
            display: 'block'
          }
        }}
      >
        ☰
      </button>

      {/* Nav Links */}
      <nav style={{
        display: 'flex',
        gap: 'clamp(20px, 4vw, 40px)',
        alignItems: 'center',
        flex: '1',
        justifyContent: 'center'
      }}>
        {navLinks.map((link) => (
          <a 
            key={link.id}
            href={link.href}
            onClick={(e) => {
              e.preventDefault();
              setActiveLink(link.id);
              if (link.href && link.href.startsWith('/')) {
                navigate(link.href);
              } else if (link.href && link.href.startsWith('#')) {
                // scroll to in-page section
                const el = document.querySelector(link.href);
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            style={{ 
              textDecoration: 'none', 
              color: activeLink === link.id ? '#667eea' : '#555',
              fontWeight: activeLink === link.id ? '700' : '600',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              fontSize: 'clamp(14px, 2vw, 16px)',
              position: 'relative',
              paddingBottom: '5px'
            }}
            onMouseEnter={(e) => {
              e.target.style.color = '#667eea';
              e.target.style.fontWeight = '700';
              if (e.target.style.borderBottom) {
                e.target.style.borderBottom = '3px solid #667eea';
              } else {
                e.target.style.borderBottom = '2px solid #667eea';
              }
            }}
            onMouseLeave={(e) => {
              if (activeLink !== link.id) {
                e.target.style.color = '#555';
                e.target.style.fontWeight = '600';
                e.target.style.borderBottom = 'none';
              }
            }}
          >
            {link.label}
            {activeLink === link.id && (
              <div style={{
                position: 'absolute',
                bottom: '0',
                left: '0',
                right: '0',
                height: '3px',
                background: 'linear-gradient(90deg, #667eea 0%, #764ba2 100%)',
                borderRadius: '2px'
              }} />
            )}
          </a>
        ))}
      </nav>

      {/* Auth Buttons */}
      <div style={{ 
        display: 'flex', 
        gap: 'clamp(10px, 2vw, 15px)',
        alignItems: 'center',
        flex: '0 0 auto'
      }}>
        <button
          onClick={() => onAuthClick('login')}
          style={{
            padding: 'clamp(8px, 1.5vw, 12px) clamp(18px, 3.5vw, 28px)',
            backgroundColor: 'transparent',
            border: '2.5px solid #667eea',
            color: '#667eea',
            borderRadius: '50px',
            cursor: 'pointer',
            fontWeight: '700',
            fontSize: 'clamp(12px, 2vw, 14px)',
            transition: 'all 0.3s ease',
            position: 'relative',
            overflow: 'hidden'
          }}
          onMouseEnter={(e) => {
            e.target.style.backgroundColor = '#667eea';
            e.target.style.color = 'white';
            e.target.style.boxShadow = '0 6px 20px rgba(102, 126, 234, 0.4)';
            e.target.style.transform = 'translateY(-2px)';
          }}
          onMouseLeave={(e) => {
            e.target.style.backgroundColor = 'transparent';
            e.target.style.color = '#667eea';
            e.target.style.boxShadow = 'none';
            e.target.style.transform = 'translateY(0)';
          }}
        >
          Login
        </button>
        <button
          onClick={() => onAuthClick('register')}
          style={{
            padding: 'clamp(8px, 1.5vw, 12px) clamp(18px, 3.5vw, 28px)',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
            border: 'none',
            borderRadius: '50px',
            cursor: 'pointer',
            fontWeight: '700',
            fontSize: 'clamp(12px, 2vw, 14px)',
            transition: 'all 0.3s ease',
            boxShadow: '0 4px 15px rgba(102, 126, 234, 0.3)',
            position: 'relative',
            overflow: 'hidden'
          }}
          onMouseEnter={(e) => {
            e.target.style.transform = 'translateY(-3px)';
            e.target.style.boxShadow = '0 10px 30px rgba(102, 126, 234, 0.5)';
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = 'translateY(0)';
            e.target.style.boxShadow = '0 4px 15px rgba(102, 126, 234, 0.3)';
          }}
        >
          Register
        </button>
      </div>

      <style>{`
        @media (max-width: 768px) {
          nav {
            display: ${isMenuOpen ? 'flex' : 'none'} !important;
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            flex-direction: column;
            background: white;
            padding: 20px;
            box-shadow: 0 4px 20px rgba(0,0,0,0.1);
            gap: 15px;
          }
          
          header {
            flex-wrap: wrap;
          }
          
          button[aria-label="menu"] {
            display: block !important;
          }
        }
        
        @media (max-width: 480px) {
          nav {
            width: 100%;
          }
          
          header {
            gap: 10px;
          }
        }
      `}</style>
    </header>
  );
}
