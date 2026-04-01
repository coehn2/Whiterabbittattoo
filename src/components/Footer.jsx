import { Mail, Phone, MapPin } from 'lucide-react';

const InstagramIcon = ({ size = 15, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
    <circle cx="12" cy="12" r="4"/>
    <circle cx="17.5" cy="6.5" r="1" fill={color} stroke="none"/>
  </svg>
);

const links = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Artists', id: 'artists' },
  { label: 'Portfolio', id: 'portfolio' },
  { label: 'Booking', id: 'booking' },
  { label: 'Contact', id: 'contact' },
];


export default function Footer() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer style={{
      background: '#080808',
      borderTop: '1px solid rgba(207,163,111,0.1)',
      padding: '5rem 2rem 2rem',
    }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        {/* Top section */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '3rem',
          marginBottom: '4rem',
        }}>
          {/* Brand */}
          <div>
            <div style={{ marginBottom: '1rem' }}>
              <div style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: '1.6rem',
                fontWeight: 700,
                background: 'linear-gradient(135deg, #cfa36f, #e0bb8a)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                letterSpacing: '0.04em',
              }}>
                White Rabbit
              </div>
              <div style={{
                fontSize: '0.6rem',
                letterSpacing: '0.3em',
                color: 'rgba(207,163,111,0.5)',
                textTransform: 'uppercase',
                fontFamily: 'Inter, sans-serif',
                marginTop: '-2px',
              }}>
                Tattoo Studio
              </div>
            </div>
            <p style={{
              fontSize: '0.82rem',
              color: 'rgba(255,255,255,0.4)',
              lineHeight: 1.8,
              fontFamily: 'Inter, sans-serif',
              maxWidth: '260px',
              marginBottom: '1.5rem',
            }}>
              Luxury tattooing in a bold, intimate atmosphere. Where art meets the skin.
            </p>
            {/* Social */}
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                color: 'rgba(255,255,255,0.5)',
                textDecoration: 'none',
                fontSize: '0.75rem',
                fontFamily: 'Inter, sans-serif',
                letterSpacing: '0.08em',
                transition: 'color 0.2s',
                padding: '8px 14px',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: '2px',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.color = '#cfa36f';
                e.currentTarget.style.borderColor = 'rgba(207,163,111,0.3)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.color = 'rgba(255,255,255,0.5)';
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)';
              }}
            >
              <InstagramIcon size={15} />
              @whiterabbittattoo
            </a>
          </div>

          {/* Quick links */}
          <div>
            <h4 style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '0.65rem',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: '#cfa36f',
              marginBottom: '1.5rem',
              fontWeight: 600,
            }}>
              Quick Links
            </h4>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              {links.map(({ label, id }) => (
                <li key={id} style={{ marginBottom: '0.6rem' }}>
                  <button
                    onClick={() => scrollTo(id)}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: 'rgba(255,255,255,0.45)',
                      fontSize: '0.85rem',
                      cursor: 'pointer',
                      padding: 0,
                      fontFamily: 'Inter, sans-serif',
                      transition: 'color 0.2s',
                      letterSpacing: '0.04em',
                    }}
                    onMouseEnter={e => e.target.style.color = '#cfa36f'}
                    onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.45)'}
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '0.65rem',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: '#cfa36f',
              marginBottom: '1.5rem',
              fontWeight: 600,
            }}>
              Contact
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {[
                { icon: <MapPin size={14} />, text: '2573 Airport Rd B, Colorado Springs, CO 80910', href: 'https://maps.google.com/?q=2573+Airport+Rd+B,+Colorado+Springs,+CO+80910' },
                { icon: <Phone size={14} />, text: '(719) 220-4325', href: 'tel:+17192204325' },
                { icon: <Mail size={14} />, text: 'contact@whiterabbittattoo.com', href: 'mailto:contact@whiterabbittattoo.com' },
              ].map(({ icon, text, href }) => (
                <div key={text} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                  <span style={{ color: 'rgba(207,163,111,0.5)', marginTop: '2px', flexShrink: 0 }}>{icon}</span>
                  {href ? (
                    <a href={href} style={{
                      fontSize: '0.82rem',
                      color: 'rgba(255,255,255,0.4)',
                      fontFamily: 'Inter, sans-serif',
                      textDecoration: 'none',
                      transition: 'color 0.2s',
                      lineHeight: 1.5,
                    }}
                      onMouseEnter={e => e.target.style.color = '#cfa36f'}
                      onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.4)'}
                    >{text}</a>
                  ) : (
                    <span style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.4)', fontFamily: 'Inter, sans-serif', lineHeight: 1.5 }}>{text}</span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Instagram */}
          <div>
            <h4 style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '0.65rem',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: '#cfa36f',
              marginBottom: '1.5rem',
              fontWeight: 600,
            }}>
              Follow Us
            </h4>
            <a
              href="https://instagram.com/whiterabbittattoo"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '10px',
                color: 'rgba(255,255,255,0.6)',
                textDecoration: 'none',
                fontSize: '0.85rem',
                fontFamily: 'Inter, sans-serif',
                letterSpacing: '0.04em',
                padding: '0.75rem 1.1rem',
                border: '1px solid rgba(207,163,111,0.15)',
                borderRadius: '3px',
                transition: 'all 0.25s',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.color = '#cfa36f';
                e.currentTarget.style.borderColor = 'rgba(207,163,111,0.4)';
                e.currentTarget.style.background = 'rgba(207,163,111,0.05)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.color = 'rgba(255,255,255,0.6)';
                e.currentTarget.style.borderColor = 'rgba(207,163,111,0.15)';
                e.currentTarget.style.background = 'transparent';
              }}
            >
              <InstagramIcon size={16} />
              @whiterabbittattoo
            </a>
            <p style={{
              marginTop: '0.75rem',
              fontSize: '0.72rem',
              color: 'rgba(255,255,255,0.25)',
              fontFamily: 'Inter, sans-serif',
              lineHeight: 1.6,
            }}>
              See our latest work and<br />behind-the-scenes content.
            </p>
          </div>
        </div>

        {/* Divider */}
        <div style={{
          height: '1px',
          background: 'linear-gradient(90deg, transparent, rgba(207,163,111,0.2), transparent)',
          marginBottom: '2rem',
        }} />

        {/* Bottom bar */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '1rem',
        }}>
          <p style={{
            fontSize: '0.72rem',
            color: 'rgba(255,255,255,0.25)',
            fontFamily: 'Inter, sans-serif',
            letterSpacing: '0.05em',
          }}>
            © 2026 White Rabbit Tattoo. All rights reserved.
          </p>
          <div style={{
            display: 'flex',
            gap: '1.5rem',
          }}>
            {['Privacy Policy', 'Terms of Service'].map(item => (
              <a
                key={item}
                href="#"
                style={{
                  fontSize: '0.7rem',
                  color: 'rgba(255,255,255,0.2)',
                  fontFamily: 'Inter, sans-serif',
                  textDecoration: 'none',
                  letterSpacing: '0.05em',
                  transition: 'color 0.2s',
                }}
                onMouseEnter={e => e.target.style.color = 'rgba(207,163,111,0.6)'}
                onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.2)'}
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
