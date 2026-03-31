import { useState, useEffect } from 'react';
import { Calendar, X } from 'lucide-react';

export default function StickyBookingCTA() {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      if (!dismissed && window.scrollY > window.innerHeight * 0.7) {
        setVisible(true);
      } else if (window.scrollY <= window.innerHeight * 0.5) {
        setVisible(false);
      }
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, [dismissed]);

  if (dismissed) return null;

  return (
    <div style={{
      position: 'fixed',
      bottom: '2rem',
      right: '2rem',
      zIndex: 999,
      transform: visible ? 'translateY(0) scale(1)' : 'translateY(20px) scale(0.9)',
      opacity: visible ? 1 : 0,
      transition: 'all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
      pointerEvents: visible ? 'auto' : 'none',
    }}>
      <div style={{
        background: 'linear-gradient(135deg, #1a1a1a, #222)',
        border: '1px solid rgba(207,163,111,0.3)',
        borderRadius: '8px',
        padding: '1rem 1.25rem',
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        boxShadow: '0 8px 40px rgba(0,0,0,0.7), 0 0 30px rgba(207,163,111,0.1)',
        minWidth: '240px',
        position: 'relative',
      }}>
        {/* Close */}
        <button
          onClick={() => setDismissed(true)}
          style={{
            position: 'absolute',
            top: '6px',
            right: '8px',
            background: 'none',
            border: 'none',
            color: 'rgba(255,255,255,0.3)',
            cursor: 'pointer',
            padding: '2px',
            transition: 'color 0.2s',
            lineHeight: 1,
          }}
          onMouseEnter={e => e.currentTarget.style.color = 'rgba(255,255,255,0.7)'}
          onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.3)'}
        >
          <X size={12} />
        </button>

        <div style={{
          width: '40px',
          height: '40px',
          background: 'linear-gradient(135deg, #cfa36f22, #cfa36f44)',
          border: '1px solid rgba(207,163,111,0.3)',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
          animation: 'pulseGold 2.5s infinite',
        }}>
          <Calendar size={17} color="#cfa36f" />
        </div>

        <div style={{ marginRight: '12px' }}>
          <div style={{
            fontSize: '0.75rem',
            fontWeight: 600,
            color: '#fff',
            fontFamily: 'Inter, sans-serif',
            letterSpacing: '0.04em',
            marginBottom: '2px',
          }}>
            Limited Spots Available
          </div>
          <button
            onClick={() => document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' })}
            style={{
              background: 'none',
              border: 'none',
              padding: 0,
              cursor: 'pointer',
              fontSize: '0.7rem',
              color: '#cfa36f',
              fontFamily: 'Inter, sans-serif',
              letterSpacing: '0.08em',
              textDecoration: 'underline',
              textDecorationColor: 'rgba(207,163,111,0.4)',
              textUnderlineOffset: '2px',
              transition: 'color 0.2s',
            }}
          >
            Book your session →
          </button>
        </div>
      </div>

      <style>{`
        @keyframes pulseGold {
          0%, 100% { box-shadow: 0 0 0 0 rgba(207,163,111,0.3); }
          50% { box-shadow: 0 0 0 8px rgba(207,163,111,0); }
        }
      `}</style>
    </div>
  );
}
