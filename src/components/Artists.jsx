import { useEffect, useRef } from 'react';
const InstagramIcon = ({ size = 16, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
    <circle cx="12" cy="12" r="4"/>
    <circle cx="17.5" cy="6.5" r="1" fill={color} stroke="none"/>
  </svg>
);

const artists = [
  {
    name: 'Chris',
    initials: 'C',
    specialty: 'Lead Artist',
    styles: ['Custom Design', 'Fine Line', 'Western'],
    bio: 'Chris brings a unique western aesthetic to his custom tattoo work. Known for fine line precision and a genuine connection with every client.',
    color: '#cfa36f',
    years: '8 yrs',
  },
  {
    name: 'Jade',
    initials: 'J',
    specialty: 'Color Specialist',
    styles: ['Couples Tattoos', 'Intricate Color', 'Floral'],
    bio: 'Jade specializes in vibrant color work that lasts a lifetime. Her couples tattoos are deeply meaningful and beautifully paired.',
    color: '#a88a5a',
    years: '6 yrs',
  },
  {
    name: 'Sierra',
    initials: 'S',
    specialty: 'Memorial Artist',
    styles: ['Memorial', 'Delicate Details', 'Portraits'],
    bio: 'Sierra creates heartfelt memorial tattoos with extraordinary attention to detail. Every piece honors someone or something precious.',
    color: '#b8894a',
    years: '5 yrs',
  },
  {
    name: 'Atraya',
    initials: 'A',
    specialty: 'Bold Designer',
    styles: ['Bold Designs', 'Neo-Traditional', 'Geometric'],
    bio: 'Atraya\'s bold designs command attention. With sharp lines and fearless composition, every piece is a statement.',
    color: '#d4a574',
    years: '7 yrs',
  },
  {
    name: 'Bunny',
    initials: 'B',
    specialty: 'Fine Line Artist',
    styles: ['Fine Line', 'Minimalist', 'Illustrative'],
    bio: 'Bunny\'s delicate fine line work is precise and timeless. Specializing in minimalist and illustrative pieces with a soft, artistic touch.',
    color: '#c4956a',
    years: '4 yrs',
  },
  {
    name: 'Samantha',
    initials: 'S',
    specialty: 'Realism & Color',
    styles: ['Realism', 'Color', 'Custom'],
    bio: 'Samantha brings a painter\'s eye to every tattoo. Her realistic and full-color pieces are rich in depth and made to stand the test of time.',
    color: '#e0a060',
    years: '6 yrs',
  },
];

export default function Artists() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const cards = sectionRef.current?.querySelectorAll('.artist-card');
          cards?.forEach((el, i) => {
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
      id="artists"
      ref={sectionRef}
      style={{
        padding: '8rem 2rem',
        background: '#0a0a0a',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background pattern */}
      <div style={{
        position: 'absolute',
        right: '-200px',
        top: '50%',
        transform: 'translateY(-50%)',
        width: '600px',
        height: '600px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(207,163,111,0.03) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        {/* Section header */}
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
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
            The Talent
            <span style={{ width: '40px', height: '1px', background: '#cfa36f' }} />
          </div>
          <h2 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            fontWeight: 600,
            color: '#fff',
            marginBottom: '1rem',
          }}>
            Meet Our{' '}
            <span style={{
              fontStyle: 'italic',
              background: 'linear-gradient(135deg, #cfa36f, #e0bb8a)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>
              Artists
            </span>
          </h2>
          <p style={{
            color: 'rgba(255,255,255,0.5)',
            fontSize: '1rem',
            maxWidth: '500px',
            margin: '0 auto',
            fontFamily: 'Inter, sans-serif',
            lineHeight: 1.7,
          }}>
            Each artist brings a distinct vision and mastery to every piece they create.
          </p>
        </div>

        {/* Artist cards grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '1.5rem',
        }}>
          {artists.map((artist) => (
            <div
              key={artist.name}
              className="artist-card"
              style={{
                background: 'linear-gradient(160deg, #151515, #1a1a1a)',
                border: '1px solid rgba(207,163,111,0.1)',
                borderRadius: '6px',
                padding: '2rem',
                transition: 'all 0.4s ease',
                opacity: 0,
                transform: 'translateY(40px)',
                cursor: 'pointer',
                position: 'relative',
                overflow: 'hidden',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = `${artist.color}50`;
                e.currentTarget.style.transform = 'translateY(-6px)';
                e.currentTarget.style.boxShadow = `0 20px 60px rgba(0,0,0,0.5), 0 0 40px ${artist.color}15`;
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = 'rgba(207,163,111,0.1)';
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              {/* Top accent line */}
              <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: '2px',
                background: `linear-gradient(90deg, transparent, ${artist.color}, transparent)`,
                opacity: 0.6,
              }} />

              {/* Avatar + name */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.25rem' }}>
                <div style={{
                  width: '64px',
                  height: '64px',
                  borderRadius: '50%',
                  background: `linear-gradient(135deg, ${artist.color}20, ${artist.color}45)`,
                  border: `1.5px solid ${artist.color}55`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.4rem',
                  fontFamily: "'Playfair Display', serif",
                  color: artist.color,
                  fontWeight: 700,
                  flexShrink: 0,
                }}>
                  {artist.initials}
                </div>
                <div>
                  <div style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: '1.3rem',
                    color: '#fff',
                    fontWeight: 600,
                    lineHeight: 1.2,
                  }}>{artist.name}</div>
                  <div style={{
                    fontSize: '0.65rem',
                    color: artist.color,
                    letterSpacing: '0.15em',
                    textTransform: 'uppercase',
                    fontFamily: 'Inter, sans-serif',
                    marginTop: '3px',
                  }}>{artist.specialty}</div>
                </div>
              </div>

              {/* Bio */}
              <p style={{
                fontSize: '0.85rem',
                color: 'rgba(255,255,255,0.55)',
                lineHeight: 1.75,
                marginBottom: '1.25rem',
                fontFamily: 'Inter, sans-serif',
              }}>
                {artist.bio}
              </p>

              {/* Style tags */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '1.25rem' }}>
                {artist.styles.map(style => (
                  <span
                    key={style}
                    style={{
                      fontSize: '0.65rem',
                      padding: '3px 10px',
                      background: `${artist.color}15`,
                      border: `1px solid ${artist.color}30`,
                      color: artist.color,
                      borderRadius: '2px',
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                      fontFamily: 'Inter, sans-serif',
                    }}
                  >
                    {style}
                  </span>
                ))}
              </div>

              {/* Footer */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                paddingTop: '1rem',
                borderTop: '1px solid rgba(255,255,255,0.06)',
              }}>
                <span style={{
                  fontSize: '0.7rem',
                  color: 'rgba(255,255,255,0.35)',
                  fontFamily: 'Inter, sans-serif',
                  letterSpacing: '0.08em',
                }}>
                  {artist.years} experience
                </span>
                <button style={{
                  background: 'none',
                  border: 'none',
                  color: 'rgba(255,255,255,0.3)',
                  cursor: 'pointer',
                  transition: 'color 0.2s',
                  padding: '2px',
                }}
                  onMouseEnter={e => e.currentTarget.style.color = artist.color}
                  onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.3)'}
                >
                  <InstagramIcon size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
