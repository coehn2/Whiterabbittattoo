import { MapPin, Phone, Mail, Clock } from 'lucide-react';

const InstagramIcon = ({ size = 18, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
    <circle cx="12" cy="12" r="4"/>
    <circle cx="17.5" cy="6.5" r="1" fill={color} stroke="none"/>
  </svg>
);
import { useRef, useEffect } from 'react';

export default function Contact() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const els = sectionRef.current?.querySelectorAll('.reveal-contact');
          els?.forEach((el, i) => {
            setTimeout(() => {
              el.style.opacity = '1';
              el.style.transform = 'translateY(0)';
            }, i * 150);
          });
        }
      },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="contact"
      ref={sectionRef}
      style={{
        padding: '8rem 2rem',
        background: 'linear-gradient(180deg, #0a0a0a 0%, #111 100%)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Left glow */}
      <div style={{
        position: 'absolute',
        bottom: '-100px',
        left: '-100px',
        width: '400px',
        height: '400px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(207,163,111,0.04) 0%, transparent 60%)',
        pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: '1280px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
        {/* Header */}
        <div
          className="reveal-contact"
          style={{
            textAlign: 'center',
            marginBottom: '4rem',
            opacity: 0,
            transform: 'translateY(30px)',
            transition: 'all 0.8s ease',
          }}
        >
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
            Visit Us
            <span style={{ width: '40px', height: '1px', background: '#cfa36f' }} />
          </div>
          <h2 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            fontWeight: 600,
            color: '#fff',
          }}>
            Find{' '}
            <span style={{
              fontStyle: 'italic',
              background: 'linear-gradient(135deg, #cfa36f, #e0bb8a)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>Us</span>
          </h2>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
          gap: '3rem',
          alignItems: 'start',
        }}>
          {/* Contact info */}
          <div
            className="reveal-contact"
            style={{
              opacity: 0,
              transform: 'translateY(30px)',
              transition: 'all 0.8s ease 0.1s',
            }}
          >
            {/* Info cards */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
              {[
                {
                  icon: <MapPin size={18} color="#cfa36f" />,
                  label: 'Address',
                  value: '2573 Airport Rd B\nColorado Springs, CO 80910',
                  href: 'https://maps.google.com/?q=2573+Airport+Rd+B,+Colorado+Springs,+CO+80910',
                },
                {
                  icon: <Phone size={18} color="#cfa36f" />,
                  label: 'Phone',
                  value: '(719) 220-4325',
                  href: 'tel:+17192204325',
                },
                {
                  icon: <Mail size={18} color="#cfa36f" />,
                  label: 'Email',
                  value: 'contact@whiterabbittattoo.com',
                  href: 'mailto:contact@whiterabbittattoo.com',
                },
                {
                  icon: <InstagramIcon size={18} color="#cfa36f" />,
                  label: 'Instagram',
                  value: '@whiterabbittattoo',
                  href: 'https://instagram.com',
                },
              ].map(({ icon, label, value, href }) => (
                <div
                  key={label}
                  style={{
                    display: 'flex',
                    gap: '1rem',
                    padding: '1.25rem',
                    background: 'rgba(207,163,111,0.04)',
                    border: '1px solid rgba(207,163,111,0.1)',
                    borderRadius: '4px',
                    transition: 'all 0.3s',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.background = 'rgba(207,163,111,0.08)';
                    e.currentTarget.style.borderColor = 'rgba(207,163,111,0.25)';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.background = 'rgba(207,163,111,0.04)';
                    e.currentTarget.style.borderColor = 'rgba(207,163,111,0.1)';
                  }}
                >
                  <div style={{
                    width: '40px',
                    height: '40px',
                    background: 'rgba(207,163,111,0.1)',
                    border: '1px solid rgba(207,163,111,0.2)',
                    borderRadius: '4px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}>
                    {icon}
                  </div>
                  <div>
                    <div style={{
                      fontSize: '0.65rem',
                      letterSpacing: '0.15em',
                      textTransform: 'uppercase',
                      color: 'rgba(255,255,255,0.35)',
                      fontFamily: 'Inter, sans-serif',
                      marginBottom: '3px',
                    }}>{label}</div>
                    {href ? (
                      <a
                        href={href}
                        target={href.startsWith('http') ? '_blank' : undefined}
                        rel="noopener noreferrer"
                        style={{
                          fontSize: '0.9rem',
                          color: 'rgba(255,255,255,0.8)',
                          fontFamily: 'Inter, sans-serif',
                          textDecoration: 'none',
                          transition: 'color 0.2s',
                          whiteSpace: 'pre-line',
                        }}
                        onMouseEnter={e => e.target.style.color = '#cfa36f'}
                        onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.8)'}
                      >
                        {value}
                      </a>
                    ) : (
                      <div style={{
                        fontSize: '0.9rem',
                        color: 'rgba(255,255,255,0.8)',
                        fontFamily: 'Inter, sans-serif',
                        whiteSpace: 'pre-line',
                      }}>{value}</div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Hours */}
            <div style={{
              padding: '1.5rem',
              background: 'rgba(207,163,111,0.04)',
              border: '1px solid rgba(207,163,111,0.1)',
              borderRadius: '4px',
            }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                marginBottom: '1rem',
              }}>
                <Clock size={15} color="#cfa36f" />
                <span style={{
                  fontSize: '0.7rem',
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase',
                  color: '#cfa36f',
                  fontFamily: 'Inter, sans-serif',
                  fontWeight: 600,
                }}>
                  Studio Hours
                </span>
              </div>
              {[
                { day: 'Mon – Thu', hours: '11:00 AM – 8:00 PM' },
                { day: 'Fri – Sat', hours: '10:00 AM – 9:00 PM' },
                { day: 'Sunday', hours: '12:00 PM – 6:00 PM' },
              ].map(({ day, hours }) => (
                <div key={day} style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  padding: '0.4rem 0',
                  borderBottom: '1px solid rgba(255,255,255,0.04)',
                }}>
                  <span style={{
                    fontSize: '0.8rem',
                    color: 'rgba(255,255,255,0.55)',
                    fontFamily: 'Inter, sans-serif',
                  }}>{day}</span>
                  <span style={{
                    fontSize: '0.8rem',
                    color: 'rgba(255,255,255,0.8)',
                    fontFamily: 'Inter, sans-serif',
                  }}>{hours}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Map placeholder */}
          <div
            className="reveal-contact"
            style={{
              opacity: 0,
              transform: 'translateY(30px)',
              transition: 'all 0.8s ease 0.2s',
            }}
          >
            <div style={{
              width: '100%',
              height: '400px',
              background: 'linear-gradient(160deg, #141414, #1c1c1c)',
              border: '1px solid rgba(207,163,111,0.15)',
              borderRadius: '6px',
              overflow: 'hidden',
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              {/* Map grid lines */}
              <div style={{
                position: 'absolute',
                inset: 0,
                backgroundImage: `
                  linear-gradient(rgba(207,163,111,0.06) 1px, transparent 1px),
                  linear-gradient(90deg, rgba(207,163,111,0.06) 1px, transparent 1px)
                `,
                backgroundSize: '40px 40px',
              }} />
              {/* Streets */}
              <div style={{
                position: 'absolute',
                inset: 0,
                backgroundImage: `
                  linear-gradient(rgba(207,163,111,0.12) 2px, transparent 2px),
                  linear-gradient(90deg, rgba(207,163,111,0.12) 2px, transparent 2px)
                `,
                backgroundSize: '120px 120px',
                backgroundPosition: '60px 60px',
              }} />
              {/* Location pin */}
              <div style={{
                position: 'relative',
                zIndex: 2,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '8px',
              }}>
                <div style={{
                  width: '56px',
                  height: '56px',
                  background: 'linear-gradient(135deg, #cfa36f, #b8894a)',
                  borderRadius: '50% 50% 50% 0',
                  transform: 'rotate(-45deg)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 4px 20px rgba(207,163,111,0.5)',
                }}>
                  <div style={{
                    transform: 'rotate(45deg)',
                    color: '#0a0a0a',
                  }}>
                    <MapPin size={22} />
                  </div>
                </div>
                <div style={{
                  background: 'rgba(10,10,10,0.9)',
                  border: '1px solid rgba(207,163,111,0.3)',
                  borderRadius: '4px',
                  padding: '0.5rem 1rem',
                  textAlign: 'center',
                }}>
                  <div style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: '0.9rem',
                    color: '#fff',
                    fontWeight: 600,
                  }}>White Rabbit Tattoo</div>
                  <div style={{
                    fontSize: '0.65rem',
                    color: 'rgba(207,163,111,0.7)',
                    fontFamily: 'Inter, sans-serif',
                    letterSpacing: '0.1em',
                    marginTop: '2px',
                  }}>2573 Airport Rd B, Colorado Springs</div>
                </div>
              </div>

              {/* Get Directions button */}
              <a
                href="https://maps.google.com/?q=2573+Airport+Rd+B,+Colorado+Springs,+CO+80910"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  position: 'absolute',
                  bottom: '1rem',
                  right: '1rem',
                  background: 'rgba(10,10,10,0.9)',
                  border: '1px solid rgba(207,163,111,0.25)',
                  color: '#cfa36f',
                  padding: '0.5rem 1rem',
                  textDecoration: 'none',
                  fontSize: '0.7rem',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  fontFamily: 'Inter, sans-serif',
                  borderRadius: '3px',
                  transition: 'all 0.2s',
                  zIndex: 3,
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.background = 'rgba(207,163,111,0.1)';
                  e.currentTarget.style.borderColor = 'rgba(207,163,111,0.5)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = 'rgba(10,10,10,0.9)';
                  e.currentTarget.style.borderColor = 'rgba(207,163,111,0.25)';
                }}
              >
                Get Directions ↗
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
