import { useState, useRef, useEffect } from 'react';

import tattoo1 from '../assets/tattoo-1.jpeg';
import tattoo2 from '../assets/tattoo-2.jpeg';
import tattoo3 from '../assets/tattoo-3.jpeg';
import tattoo4 from '../assets/tattoo-4.jpeg';
import tattoo5 from '../assets/tattoo-5.jpeg';
import tattoo6 from '../assets/tattoo-6.jpeg';
import tattoo7 from '../assets/tattoo-7.jpeg';
import tattoo8 from '../assets/tattoo-8.jpeg';
import tattoo9 from '../assets/tattoo-9.jpeg';
import tattoo10 from '../assets/tattoo-10.jpeg';

const filters = ['All', 'Fine Line', 'Black & Grey', 'Color', 'Custom', 'Memorial'];

const portfolioItems = [
  { id: 1, src: tattoo1,  style: 'Custom',      artist: 'Chris' },
  { id: 2, src: tattoo2,  style: 'Fine Line',    artist: 'Bunny' },
  { id: 3, src: tattoo3,  style: 'Color',        artist: 'Jade' },
  { id: 4, src: tattoo4,  style: 'Black & Grey', artist: 'Atraya' },
  { id: 5, src: tattoo5,  style: 'Custom',       artist: 'Samantha' },
  { id: 6, src: tattoo6,  style: 'Fine Line',    artist: 'Sierra' },
  { id: 7, src: tattoo7,  style: 'Color',        artist: 'Bunny' },
  { id: 8, src: tattoo8,  style: 'Black & Grey', artist: 'Chris' },
  { id: 9, src: tattoo9,  style: 'Memorial',     artist: 'Samantha' },
  { id: 10, src: tattoo10, style: 'Custom',      artist: 'Atraya' },
];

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
                background: '#141414',
                border: '1px solid rgba(207,163,111,0.08)',
                borderRadius: '4px',
                overflow: 'hidden',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
              }}
              onMouseEnter={() => setHoveredId(item.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              {/* Real photo */}
              <img
                src={item.src}
                alt={`${item.style} tattoo by ${item.artist}`}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  display: 'block',
                  transition: 'transform 0.4s ease',
                  transform: hoveredId === item.id ? 'scale(1.05)' : 'scale(1)',
                }}
              />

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
