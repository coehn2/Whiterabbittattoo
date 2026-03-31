import { useEffect, useRef } from 'react';

const artists = [
  { name: 'Chris', role: 'Lead Artist', initials: 'C', color: '#cfa36f' },
  { name: 'Jade', role: 'Color Specialist', initials: 'J', color: '#9a7a4e' },
  { name: 'Sierra', role: 'Memorial Artist', initials: 'S', color: '#b8894a' },
  { name: 'Atraya', role: 'Bold Designer', initials: 'A', color: '#d4a574' },
];

function useIntersect(callback) {
  const ref = useRef(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) callback(); },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [callback]);
  return ref;
}

export default function About() {
  const sectionRef = useIntersect(() => {
    const items = sectionRef.current?.querySelectorAll('.reveal');
    items?.forEach((el, i) => {
      setTimeout(() => {
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
      }, i * 120);
    });
  });

  return (
    <section
      id="about"
      ref={sectionRef}
      style={{
        background: 'linear-gradient(180deg, #0a0a0a 0%, #111 50%, #0a0a0a 100%)',
        padding: '8rem 2rem',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background accent */}
      <div style={{
        position: 'absolute',
        left: '-200px',
        top: '50%',
        transform: 'translateY(-50%)',
        width: '500px',
        height: '500px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(207,163,111,0.04) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
          gap: '5rem',
          alignItems: 'center',
        }}>
          {/* Text block */}
          <div>
            <div
              className="reveal"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                marginBottom: '1.5rem',
                opacity: 0,
                transform: 'translateY(30px)',
                transition: 'all 0.8s ease',
              }}
            >
              <div style={{ width: '40px', height: '1px', background: '#cfa36f' }} />
              <span style={{
                fontSize: '0.7rem',
                letterSpacing: '0.25em',
                textTransform: 'uppercase',
                color: '#cfa36f',
                fontFamily: 'Inter, sans-serif',
              }}>
                Our Story
              </span>
            </div>

            <h2
              className="reveal"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: 'clamp(2rem, 4vw, 3rem)',
                fontWeight: 600,
                lineHeight: 1.2,
                marginBottom: '1.5rem',
                color: '#fff',
                opacity: 0,
                transform: 'translateY(30px)',
                transition: 'all 0.8s ease',
              }}
            >
              Welcome to{' '}
              <span style={{
                background: 'linear-gradient(135deg, #cfa36f, #e0bb8a)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                fontStyle: 'italic',
              }}>
                White Rabbit
              </span>
            </h2>

            <p
              className="reveal"
              style={{
                fontSize: '1.05rem',
                lineHeight: 1.9,
                color: 'rgba(255,255,255,0.65)',
                marginBottom: '2rem',
                opacity: 0,
                transform: 'translateY(30px)',
                transition: 'all 0.8s ease',
                fontFamily: 'Inter, sans-serif',
              }}
            >
              At White Rabbit, we blend artistry, precision, and comfort. Every tattoo is
              custom-designed and executed with care by our world-class artists. From your first
              piece to your next masterpiece, we create an experience that's as memorable as the
              ink itself.
            </p>

            {/* Values */}
            <div
              className="reveal"
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '1rem',
                opacity: 0,
                transform: 'translateY(30px)',
                transition: 'all 0.8s ease',
              }}
            >
              {[
                { label: 'Custom Design', desc: 'Every piece is uniquely yours' },
                { label: 'World-Class Artists', desc: 'Masters of their craft' },
                { label: 'Luxury Experience', desc: 'Comfort & care throughout' },
                { label: 'Premium Inks', desc: 'Long-lasting, vibrant results' },
              ].map(({ label, desc }) => (
                <div
                  key={label}
                  style={{
                    padding: '1rem',
                    background: 'rgba(207,163,111,0.04)',
                    border: '1px solid rgba(207,163,111,0.12)',
                    borderRadius: '4px',
                    transition: 'border-color 0.3s, background 0.3s',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.borderColor = 'rgba(207,163,111,0.35)';
                    e.currentTarget.style.background = 'rgba(207,163,111,0.08)';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.borderColor = 'rgba(207,163,111,0.12)';
                    e.currentTarget.style.background = 'rgba(207,163,111,0.04)';
                  }}
                >
                  <div style={{
                    fontSize: '0.8rem',
                    fontWeight: 600,
                    color: '#cfa36f',
                    fontFamily: 'Inter, sans-serif',
                    marginBottom: '3px',
                    letterSpacing: '0.05em',
                  }}>{label}</div>
                  <div style={{
                    fontSize: '0.75rem',
                    color: 'rgba(255,255,255,0.45)',
                    fontFamily: 'Inter, sans-serif',
                  }}>{desc}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Artist portraits grid */}
          <div
            className="reveal"
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '1rem',
              opacity: 0,
              transform: 'translateY(30px)',
              transition: 'all 0.8s ease',
            }}
          >
            {artists.map((artist, i) => (
              <div
                key={artist.name}
                style={{
                  aspectRatio: '1',
                  background: `linear-gradient(135deg, #1a1a1a, #222)`,
                  border: '1px solid rgba(207,163,111,0.12)',
                  borderRadius: '4px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.5rem',
                  cursor: 'pointer',
                  transition: 'all 0.35s ease',
                  position: 'relative',
                  overflow: 'hidden',
                  marginTop: i % 2 === 1 ? '1.5rem' : '0',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = 'rgba(207,163,111,0.45)';
                  e.currentTarget.style.transform = 'translateY(-4px)';
                  e.currentTarget.style.boxShadow = '0 12px 40px rgba(0,0,0,0.5)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = 'rgba(207,163,111,0.12)';
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                {/* Avatar circle */}
                <div style={{
                  width: '64px',
                  height: '64px',
                  borderRadius: '50%',
                  background: `linear-gradient(135deg, ${artist.color}33, ${artist.color}66)`,
                  border: `1.5px solid ${artist.color}66`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.5rem',
                  fontFamily: "'Playfair Display', serif",
                  color: artist.color,
                  fontWeight: 600,
                }}>
                  {artist.initials}
                </div>
                <div style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: '1.1rem',
                  color: '#fff',
                  fontWeight: 600,
                }}>{artist.name}</div>
                <div style={{
                  fontSize: '0.65rem',
                  color: 'rgba(207,163,111,0.7)',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  fontFamily: 'Inter, sans-serif',
                }}>{artist.role}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
