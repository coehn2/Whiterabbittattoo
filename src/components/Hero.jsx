import { useEffect, useRef } from 'react';

export default function Hero() {
  const headlineRef = useRef(null);
  const subRef = useRef(null);
  const ctaRef = useRef(null);

  useEffect(() => {
    const items = [headlineRef, subRef, ctaRef];
    items.forEach((ref, i) => {
      if (ref.current) {
        ref.current.style.opacity = '0';
        ref.current.style.transform = 'translateY(40px)';
        setTimeout(() => {
          if (ref.current) {
            ref.current.style.transition = 'opacity 1s ease, transform 1s ease';
            ref.current.style.opacity = '1';
            ref.current.style.transform = 'translateY(0)';
          }
        }, 400 + i * 250);
      }
    });
  }, []);

  return (
    <section
      id="home"
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        background: '#0a0a0a',
      }}
    >
      {/* Background gradient layers */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: `
          radial-gradient(ellipse 80% 60% at 50% 40%, rgba(207,163,111,0.06) 0%, transparent 60%),
          radial-gradient(ellipse 60% 80% at 80% 20%, rgba(207,163,111,0.04) 0%, transparent 50%),
          linear-gradient(180deg, #0a0a0a 0%, #111111 50%, #0a0a0a 100%)
        `,
      }} />

      {/* Animated grid lines */}
      <div style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: `
          linear-gradient(rgba(207,163,111,0.04) 1px, transparent 1px),
          linear-gradient(90deg, rgba(207,163,111,0.04) 1px, transparent 1px)
        `,
        backgroundSize: '80px 80px',
        maskImage: 'radial-gradient(ellipse 80% 80% at 50% 50%, black 40%, transparent 100%)',
      }} />

      {/* Large decorative rabbit silhouette */}
      <div style={{
        position: 'absolute',
        right: '-5%',
        top: '50%',
        transform: 'translateY(-50%)',
        width: '55%',
        maxWidth: '700px',
        opacity: 0.025,
        pointerEvents: 'none',
        userSelect: 'none',
      }}>
        <svg viewBox="0 0 400 500" fill="white" xmlns="http://www.w3.org/2000/svg">
          <path d="M200 480 C120 480 60 430 60 360 C60 320 80 285 110 265 C90 240 70 200 65 160 C60 120 70 80 90 55 C110 30 135 20 145 40 C150 50 148 75 145 100 C175 85 200 80 225 80 C222 55 220 30 225 20 C235 0 260 10 280 35 C300 60 310 100 305 140 C300 180 280 220 260 245 C290 265 310 300 310 340 C310 430 280 480 200 480Z"/>
        </svg>
      </div>

      {/* Vertical text accent */}
      <div style={{
        position: 'absolute',
        left: '3rem',
        top: '50%',
        transform: 'translateY(-50%) rotate(-90deg)',
        transformOrigin: 'center',
        color: 'rgba(207,163,111,0.3)',
        fontSize: '0.65rem',
        letterSpacing: '0.3em',
        textTransform: 'uppercase',
        fontFamily: 'Inter, sans-serif',
        whiteSpace: 'nowrap',
      }}>
        Est. 2020 · Luxury Tattoo Studio
      </div>

      {/* Main content */}
      <div style={{ position: 'relative', zIndex: 10, textAlign: 'center', padding: '0 2rem', maxWidth: '900px' }}>
        {/* Eyebrow */}
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '12px',
          marginBottom: '2rem',
          color: 'rgba(207,163,111,0.7)',
          fontSize: '0.7rem',
          letterSpacing: '0.3em',
          textTransform: 'uppercase',
          fontFamily: 'Inter, sans-serif',
        }}>
          <span style={{ width: '40px', height: '1px', background: 'rgba(207,163,111,0.5)' }} />
          White Rabbit Tattoo
          <span style={{ width: '40px', height: '1px', background: 'rgba(207,163,111,0.5)' }} />
        </div>

        {/* Main headline */}
        <h1
          ref={headlineRef}
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 'clamp(3.5rem, 9vw, 7rem)',
            fontWeight: 700,
            lineHeight: 1.0,
            letterSpacing: '-0.02em',
            marginBottom: '1.5rem',
            color: '#fff',
          }}
        >
          Ink.{' '}
          <em style={{
            fontStyle: 'italic',
            background: 'linear-gradient(135deg, #cfa36f, #e0bb8a, #cfa36f)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}>
            Art.
          </em>{' '}
          Experience.
        </h1>

        {/* Subheadline */}
        <p
          ref={subRef}
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 'clamp(1rem, 2.5vw, 1.35rem)',
            color: 'rgba(255,255,255,0.6)',
            letterSpacing: '0.04em',
            marginBottom: '3rem',
            fontStyle: 'italic',
            fontWeight: 400,
          }}
        >
          Luxury tattooing in a bold, intimate atmosphere.
        </p>

        {/* CTA Buttons */}
        <div ref={ctaRef} style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <a
            href="#booking"
            onClick={e => { e.preventDefault(); document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' }); }}
            style={{
              display: 'inline-block',
              background: 'linear-gradient(135deg, #cfa36f, #b8894a)',
              color: '#0a0a0a',
              padding: '1rem 2.5rem',
              textDecoration: 'none',
              fontSize: '0.8rem',
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              fontWeight: 700,
              fontFamily: 'Inter, sans-serif',
              borderRadius: '2px',
              transition: 'transform 0.2s, box-shadow 0.2s',
              boxShadow: '0 4px 24px rgba(207,163,111,0.3)',
            }}
            onMouseEnter={e => {
              e.target.style.transform = 'translateY(-2px)';
              e.target.style.boxShadow = '0 8px 32px rgba(207,163,111,0.4)';
            }}
            onMouseLeave={e => {
              e.target.style.transform = 'translateY(0)';
              e.target.style.boxShadow = '0 4px 24px rgba(207,163,111,0.3)';
            }}
          >
            Book Your Session
          </a>
          <a
            href="#portfolio"
            onClick={e => { e.preventDefault(); document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' }); }}
            style={{
              display: 'inline-block',
              background: 'transparent',
              color: 'rgba(255,255,255,0.8)',
              padding: '1rem 2.5rem',
              textDecoration: 'none',
              fontSize: '0.8rem',
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              fontWeight: 500,
              fontFamily: 'Inter, sans-serif',
              border: '1px solid rgba(255,255,255,0.2)',
              borderRadius: '2px',
              transition: 'all 0.2s',
            }}
            onMouseEnter={e => {
              e.target.style.borderColor = 'rgba(207,163,111,0.5)';
              e.target.style.color = '#cfa36f';
            }}
            onMouseLeave={e => {
              e.target.style.borderColor = 'rgba(255,255,255,0.2)';
              e.target.style.color = 'rgba(255,255,255,0.8)';
            }}
          >
            View Our Work
          </a>
        </div>

        {/* Trust badge */}
        <div style={{
          marginTop: '4rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '2rem',
          flexWrap: 'wrap',
        }}>
          {[
            { num: '500+', label: 'Happy Clients' },
            { num: '4.9★', label: 'Google Rating' },
            { num: '6+', label: 'Years of Excellence' },
          ].map(({ num, label }) => (
            <div key={label} style={{ textAlign: 'center' }}>
              <div style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: '1.5rem',
                color: '#cfa36f',
                fontWeight: 600,
                lineHeight: 1,
              }}>{num}</div>
              <div style={{
                fontSize: '0.65rem',
                color: 'rgba(255,255,255,0.4)',
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                marginTop: '4px',
                fontFamily: 'Inter, sans-serif',
              }}>{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div style={{
        position: 'absolute',
        bottom: '2rem',
        left: '50%',
        transform: 'translateX(-50%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '8px',
        animation: 'bounce 2s infinite',
        cursor: 'pointer',
      }}
        onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
      >
        <span style={{ fontSize: '0.6rem', letterSpacing: '0.2em', color: 'rgba(207,163,111,0.5)', textTransform: 'uppercase', fontFamily: 'Inter' }}>Scroll</span>
        <div style={{
          width: '24px',
          height: '38px',
          border: '1.5px solid rgba(207,163,111,0.3)',
          borderRadius: '12px',
          display: 'flex',
          justifyContent: 'center',
          paddingTop: '6px',
        }}>
          <div style={{
            width: '3px',
            height: '8px',
            background: '#cfa36f',
            borderRadius: '2px',
            animation: 'scrollDot 2s infinite',
          }} />
        </div>
      </div>

      <style>{`
        @keyframes bounce {
          0%, 100% { transform: translateX(-50%) translateY(0); }
          50% { transform: translateX(-50%) translateY(6px); }
        }
        @keyframes scrollDot {
          0% { opacity: 1; transform: translateY(0); }
          100% { opacity: 0; transform: translateY(10px); }
        }
      `}</style>
    </section>
  );
}
