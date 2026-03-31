import { useState, useRef, useEffect } from 'react';

const filters = ['All', 'Fine Line', 'Black & Grey', 'Color', 'Custom', 'Memorial'];

// Generate portfolio items with CSS art placeholders
const portfolioItems = [
  { id: 1, style: 'Fine Line', artist: 'Chris', w: 300, h: 380, hue: '35deg' },
  { id: 2, style: 'Color', artist: 'Jade', w: 300, h: 260, hue: '25deg' },
  { id: 3, style: 'Memorial', artist: 'Sierra', w: 300, h: 340, hue: '40deg' },
  { id: 4, style: 'Black & Grey', artist: 'Atraya', w: 300, h: 220, hue: '0deg' },
  { id: 5, style: 'Custom', artist: 'Chris', w: 300, h: 400, hue: '30deg' },
  { id: 6, style: 'Fine Line', artist: 'Sierra', w: 300, h: 280, hue: '35deg' },
  { id: 7, style: 'Color', artist: 'Jade', w: 300, h: 350, hue: '20deg' },
  { id: 8, style: 'Black & Grey', artist: 'Chris', w: 300, h: 260, hue: '0deg' },
  { id: 9, style: 'Memorial', artist: 'Sierra', w: 300, h: 310, hue: '40deg' },
  { id: 10, style: 'Custom', artist: 'Atraya', w: 300, h: 290, hue: '30deg' },
  { id: 11, style: 'Fine Line', artist: 'Jade', w: 300, h: 360, hue: '35deg' },
  { id: 12, style: 'Color', artist: 'Chris', w: 300, h: 240, hue: '25deg' },
];

// Tattoo SVG patterns for each item
const TattooArt = ({ id, style, hue }) => {
  const patterns = {
    'Fine Line': (
      <g stroke="#cfa36f" strokeWidth="0.8" fill="none" opacity="0.9">
        <circle cx="150" cy="120" r="60" />
        <circle cx="150" cy="120" r="40" />
        <circle cx="150" cy="120" r="20" />
        <path d="M150 60 L150 180 M90 120 L210 120" />
        <path d="M107 77 L193 163 M107 163 L193 77" />
        <path d="M150 120 m-70,0 a70,70 0 1,0 140,0" strokeDasharray="4 3" />
        <circle cx="150" cy="50" r="8" />
        <circle cx="150" cy="190" r="8" />
      </g>
    ),
    'Color': (
      <g>
        <path d="M150 80 C170 80 190 100 190 125 C190 160 150 200 150 200 C150 200 110 160 110 125 C110 100 130 80 150 80Z" fill="#cfa36f" opacity="0.7" />
        <path d="M150 95 C165 95 178 110 178 128 C178 152 150 185 150 185 C150 185 122 152 122 128 C122 110 135 95 150 95Z" fill="#e0bb8a" opacity="0.5" />
        <circle cx="150" cy="115" r="12" fill="white" opacity="0.6" />
        <path d="M120 240 Q150 220 180 240" stroke="#cfa36f" strokeWidth="1.5" fill="none" />
        <path d="M130 255 Q150 235 170 255" stroke="#cfa36f" strokeWidth="1" fill="none" opacity="0.6" />
      </g>
    ),
    'Memorial': (
      <g fill="none" stroke="rgba(207,163,111,0.8)" strokeWidth="1">
        <path d="M150 70 L150 230" />
        <path d="M110 110 L190 110" />
        <path d="M115 90 Q150 70 185 90" />
        <text x="150" y="170" textAnchor="middle" fill="rgba(207,163,111,0.7)" fontSize="12" fontFamily="Playfair Display" fontStyle="italic">Forever</text>
        <text x="150" y="188" textAnchor="middle" fill="rgba(207,163,111,0.5)" fontSize="10" fontFamily="Inter">in our hearts</text>
        <circle cx="150" cy="85" r="6" fill="rgba(207,163,111,0.4)" />
        <path d="M130 205 Q150 195 170 205" strokeWidth="0.8" />
      </g>
    ),
    'Black & Grey': (
      <g>
        <path d="M100 80 C120 60 180 60 200 80 C220 100 220 200 150 230 C80 200 80 100 100 80Z" fill="rgba(80,80,80,0.4)" stroke="rgba(207,163,111,0.5)" strokeWidth="0.8" />
        <path d="M115 100 C130 85 170 85 185 100 C200 115 200 195 150 215 C100 195 100 115 115 100Z" fill="rgba(50,50,50,0.5)" />
        <circle cx="150" cy="140" r="25" fill="rgba(207,163,111,0.15)" stroke="rgba(207,163,111,0.4)" strokeWidth="0.8" />
        <path d="M135 140 L165 140 M150 125 L150 155" stroke="rgba(207,163,111,0.6)" strokeWidth="1.5" />
      </g>
    ),
    'Custom': (
      <g>
        <polygon points="150,70 180,130 240,140 195,183 205,243 150,215 95,243 105,183 60,140 120,130" fill="none" stroke="#cfa36f" strokeWidth="0.8" opacity="0.8" />
        <polygon points="150,95 172,140 222,148 188,181 196,230 150,207 104,230 112,181 78,148 128,140" fill="rgba(207,163,111,0.06)" stroke="#cfa36f" strokeWidth="0.5" opacity="0.6" />
        <circle cx="150" cy="158" r="18" fill="none" stroke="#cfa36f" strokeWidth="0.8" opacity="0.7" />
        <circle cx="150" cy="158" r="6" fill="rgba(207,163,111,0.4)" />
      </g>
    ),
  };

  return (
    <svg viewBox="0 0 300 300" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg"
      style={{ filter: `hue-rotate(${hue})` }}>
      <rect width="300" height="300" fill="transparent" />
      {patterns[style] || patterns['Custom']}
    </svg>
  );
};

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [hoveredId, setHoveredId] = useState(null);
  const sectionRef = useRef(null);

  const filtered = activeFilter === 'All'
    ? portfolioItems
    : portfolioItems.filter(item => item.style === activeFilter);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const items = sectionRef.current?.querySelectorAll('.portfolio-header');
          items?.forEach((el, i) => {
            setTimeout(() => {
              el.style.opacity = '1';
              el.style.transform = 'translateY(0)';
            }, i * 150);
          });
        }
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="portfolio"
      ref={sectionRef}
      style={{
        padding: '8rem 2rem',
        background: '#0a0a0a',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        {/* Header */}
        <div className="portfolio-header" style={{
          textAlign: 'center',
          marginBottom: '3rem',
          opacity: 0,
          transform: 'translateY(30px)',
          transition: 'all 0.8s ease',
        }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '12px',
            marginBottom: '1.5rem',
            color: '#cfa36f',
            fontSize: '0.7rem',
            letterSpacing: '0.25em',
            textTransform: 'uppercase',
            fontFamily: 'Inter, sans-serif',
          }}>
            <span style={{ width: '40px', height: '1px', background: '#cfa36f' }} />
            Gallery
            <span style={{ width: '40px', height: '1px', background: '#cfa36f' }} />
          </div>
          <h2 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            fontWeight: 600,
            color: '#fff',
            marginBottom: '1rem',
          }}>
            Our Work{' '}
            <span style={{
              fontStyle: 'italic',
              background: 'linear-gradient(135deg, #cfa36f, #e0bb8a)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>
              Speaks for Itself
            </span>
          </h2>
          <p style={{
            color: 'rgba(255,255,255,0.5)',
            fontSize: '1rem',
            fontFamily: 'Inter, sans-serif',
            lineHeight: 1.7,
            maxWidth: '500px',
            margin: '0 auto',
          }}>
            Each piece is a collaboration between artist and client — unique, intentional, permanent.
          </p>
        </div>

        {/* Filter tabs */}
        <div className="portfolio-header" style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '8px',
          justifyContent: 'center',
          marginBottom: '3rem',
          opacity: 0,
          transform: 'translateY(30px)',
          transition: 'all 0.8s ease 0.15s',
        }}>
          {filters.map(f => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              style={{
                padding: '0.5rem 1.25rem',
                background: activeFilter === f ? 'linear-gradient(135deg, #cfa36f, #b8894a)' : 'transparent',
                border: activeFilter === f ? 'none' : '1px solid rgba(207,163,111,0.2)',
                color: activeFilter === f ? '#0a0a0a' : 'rgba(255,255,255,0.6)',
                fontFamily: 'Inter, sans-serif',
                fontSize: '0.75rem',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                cursor: 'pointer',
                borderRadius: '2px',
                fontWeight: activeFilter === f ? 600 : 400,
                transition: 'all 0.25s ease',
              }}
              onMouseEnter={e => {
                if (activeFilter !== f) {
                  e.currentTarget.style.borderColor = 'rgba(207,163,111,0.5)';
                  e.currentTarget.style.color = '#cfa36f';
                }
              }}
              onMouseLeave={e => {
                if (activeFilter !== f) {
                  e.currentTarget.style.borderColor = 'rgba(207,163,111,0.2)';
                  e.currentTarget.style.color = 'rgba(255,255,255,0.6)';
                }
              }}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Masonry grid */}
        <div className="masonry-grid">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="masonry-item"
              style={{
                position: 'relative',
                background: 'linear-gradient(160deg, #141414, #1e1e1e)',
                border: '1px solid rgba(207,163,111,0.08)',
                borderRadius: '4px',
                overflow: 'hidden',
                cursor: 'pointer',
                aspectRatio: `3 / ${item.h / 100}`,
                transition: 'all 0.3s ease',
              }}
              onMouseEnter={() => setHoveredId(item.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              {/* Art */}
              <div style={{
                width: '100%',
                height: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '1rem',
                minHeight: '180px',
              }}>
                <TattooArt id={item.id} style={item.style} hue={item.hue} />
              </div>

              {/* Hover overlay */}
              <div style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(to top, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.4) 50%, transparent 100%)',
                opacity: hoveredId === item.id ? 1 : 0,
                transition: 'opacity 0.35s ease',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'flex-end',
                padding: '1.25rem',
              }}>
                <div style={{
                  transform: hoveredId === item.id ? 'translateY(0)' : 'translateY(12px)',
                  transition: 'transform 0.35s ease',
                }}>
                  <div style={{
                    fontSize: '0.85rem',
                    fontWeight: 600,
                    color: '#fff',
                    fontFamily: 'Inter, sans-serif',
                    marginBottom: '2px',
                  }}>
                    {item.artist}
                  </div>
                  <div style={{
                    fontSize: '0.65rem',
                    color: '#cfa36f',
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    fontFamily: 'Inter, sans-serif',
                  }}>
                    {item.style}
                  </div>
                </div>
              </div>

              {/* Style badge */}
              <div style={{
                position: 'absolute',
                top: '8px',
                right: '8px',
                background: 'rgba(10,10,10,0.7)',
                border: '1px solid rgba(207,163,111,0.2)',
                borderRadius: '2px',
                padding: '2px 8px',
                fontSize: '0.6rem',
                color: 'rgba(207,163,111,0.7)',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                fontFamily: 'Inter, sans-serif',
                opacity: hoveredId === item.id ? 0 : 1,
                transition: 'opacity 0.2s',
              }}>
                {item.style}
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div style={{ textAlign: 'center', marginTop: '3rem' }}>
          <p style={{
            color: 'rgba(255,255,255,0.45)',
            fontSize: '0.85rem',
            fontFamily: 'Inter, sans-serif',
            marginBottom: '1.5rem',
            fontStyle: 'italic',
          }}>
            See more of our work on Instagram
          </p>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              color: 'rgba(255,255,255,0.7)',
              textDecoration: 'none',
              fontSize: '0.8rem',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              fontFamily: 'Inter, sans-serif',
              border: '1px solid rgba(207,163,111,0.2)',
              padding: '0.75rem 1.75rem',
              borderRadius: '2px',
              transition: 'all 0.25s',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.borderColor = 'rgba(207,163,111,0.5)';
              e.currentTarget.style.color = '#cfa36f';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.borderColor = 'rgba(207,163,111,0.2)';
              e.currentTarget.style.color = 'rgba(255,255,255,0.7)';
            }}
          >
            @whiterabbittattoo
          </a>
        </div>
      </div>
    </section>
  );
}
