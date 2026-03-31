import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const links = ['Home', 'About', 'Artists', 'Portfolio', 'Booking', 'Contact'];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id.toLowerCase());
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    setOpen(false);
  };

  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        transition: 'all 0.4s ease',
        background: scrolled ? 'rgba(10,10,10,0.95)' : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(207,163,111,0.15)' : 'none',
      }}
    >
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 2rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '70px' }}>
          {/* Logo */}
          <div style={{ cursor: 'pointer' }} onClick={() => scrollTo('home')}>
            <span style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: '1.4rem',
              fontWeight: 600,
              letterSpacing: '0.05em',
              background: 'linear-gradient(135deg, #cfa36f, #e0bb8a)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>
              White Rabbit
            </span>
            <span style={{
              display: 'block',
              fontSize: '0.6rem',
              letterSpacing: '0.25em',
              color: 'rgba(207,163,111,0.7)',
              textTransform: 'uppercase',
              marginTop: '-2px',
            }}>
              Tattoo
            </span>
          </div>

          {/* Desktop links */}
          <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}
               className="hidden-mobile">
            {links.map(link => (
              <button
                key={link}
                onClick={() => scrollTo(link)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'rgba(255,255,255,0.75)',
                  fontSize: '0.8rem',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                  transition: 'color 0.3s',
                  padding: '4px 0',
                  fontFamily: 'Inter, sans-serif',
                  position: 'relative',
                }}
                onMouseEnter={e => e.target.style.color = '#cfa36f'}
                onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.75)'}
              >
                {link}
              </button>
            ))}
            <button
              onClick={() => scrollTo('booking')}
              style={{
                background: 'linear-gradient(135deg, #cfa36f, #b8894a)',
                border: 'none',
                color: '#0a0a0a',
                padding: '0.5rem 1.4rem',
                borderRadius: '2px',
                fontSize: '0.75rem',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                fontWeight: 600,
                cursor: 'pointer',
                fontFamily: 'Inter, sans-serif',
                transition: 'opacity 0.2s',
              }}
              onMouseEnter={e => e.target.style.opacity = '0.85'}
              onMouseLeave={e => e.target.style.opacity = '1'}
            >
              Request a Tattoo
            </button>
          </div>

          {/* Mobile menu toggle */}
          <button
            className="show-mobile"
            onClick={() => setOpen(!open)}
            style={{
              background: 'none',
              border: 'none',
              color: '#cfa36f',
              cursor: 'pointer',
              padding: '4px',
              display: 'none',
            }}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div style={{
        overflow: 'hidden',
        maxHeight: open ? '400px' : '0',
        transition: 'max-height 0.4s ease',
        background: 'rgba(10,10,10,0.98)',
        borderTop: open ? '1px solid rgba(207,163,111,0.15)' : 'none',
      }}>
        <div style={{ padding: '1rem 2rem 1.5rem' }}>
          {links.map(link => (
            <button
              key={link}
              onClick={() => scrollTo(link)}
              style={{
                display: 'block',
                width: '100%',
                textAlign: 'left',
                background: 'none',
                border: 'none',
                color: 'rgba(255,255,255,0.8)',
                fontSize: '1rem',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                cursor: 'pointer',
                padding: '0.75rem 0',
                borderBottom: '1px solid rgba(255,255,255,0.05)',
                fontFamily: 'Inter, sans-serif',
              }}
            >
              {link}
            </button>
          ))}
          <button
            onClick={() => scrollTo('booking')}
            style={{
              marginTop: '1rem',
              width: '100%',
              background: 'linear-gradient(135deg, #cfa36f, #b8894a)',
              border: 'none',
              color: '#0a0a0a',
              padding: '0.75rem',
              fontSize: '0.85rem',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              fontWeight: 600,
              cursor: 'pointer',
              borderRadius: '2px',
              fontFamily: 'Inter, sans-serif',
            }}
          >
            Request a Tattoo
          </button>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .hidden-mobile { display: none !important; }
          .show-mobile { display: block !important; }
        }
      `}</style>
    </nav>
  );
}
