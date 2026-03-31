import { useRef, useEffect } from 'react';
import { Phone, Calendar, Clock } from 'lucide-react';

export default function Booking() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const els = sectionRef.current?.querySelectorAll('.reveal-booking');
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
      id="booking"
      ref={sectionRef}
      style={{
        padding: '8rem 2rem',
        background: 'linear-gradient(180deg, #0a0a0a 0%, #0d0d0d 100%)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background accent */}
      <div style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: `
          linear-gradient(rgba(207,163,111,0.025) 1px, transparent 1px),
          linear-gradient(90deg, rgba(207,163,111,0.025) 1px, transparent 1px)
        `,
        backgroundSize: '60px 60px',
        maskImage: 'radial-gradient(ellipse 70% 70% at 50% 50%, black 30%, transparent 80%)',
      }} />

      {/* Gold radial glow */}
      <div style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '600px',
        height: '600px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(207,163,111,0.05) 0%, transparent 60%)',
        pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: '900px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
        {/* Header */}
        <div
          className="reveal-booking"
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
            Book a Session
            <span style={{ width: '40px', height: '1px', background: '#cfa36f' }} />
          </div>

          <h2 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 'clamp(2rem, 4.5vw, 3.5rem)',
            fontWeight: 600,
            color: '#fff',
            marginBottom: '1.25rem',
            lineHeight: 1.2,
          }}>
            Reserve Your{' '}
            <span style={{
              fontStyle: 'italic',
              background: 'linear-gradient(135deg, #cfa36f, #e0bb8a)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>
              Spot Today
            </span>
          </h2>

          <p style={{
            fontSize: '1.05rem',
            color: 'rgba(255,255,255,0.6)',
            fontFamily: 'Inter, sans-serif',
            lineHeight: 1.75,
            maxWidth: '600px',
            margin: '0 auto',
          }}>
            White Rabbit Tattoo offers limited sessions to ensure every client receives
            the luxury experience they deserve. Book online or contact us directly.
          </p>
        </div>

        {/* Urgency banner */}
        <div
          className="reveal-booking"
          style={{
            background: 'rgba(207,163,111,0.06)',
            border: '1px solid rgba(207,163,111,0.2)',
            borderRadius: '4px',
            padding: '1rem 1.5rem',
            marginBottom: '2.5rem',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            opacity: 0,
            transform: 'translateY(30px)',
            transition: 'all 0.8s ease 0.1s',
          }}
        >
          <Clock size={16} color="#cfa36f" />
          <span style={{
            fontSize: '0.85rem',
            color: 'rgba(255,255,255,0.7)',
            fontFamily: 'Inter, sans-serif',
          }}>
            <strong style={{ color: '#cfa36f' }}>Limited availability</strong> — Sessions fill up fast. Secure your spot to avoid waiting weeks.
          </span>
        </div>

        {/* CTA buttons */}
        <div
          className="reveal-booking"
          style={{
            display: 'flex',
            gap: '1rem',
            justifyContent: 'center',
            flexWrap: 'wrap',
            marginBottom: '2rem',
            opacity: 0,
            transform: 'translateY(30px)',
            transition: 'all 0.8s ease 0.2s',
          }}
        >
          <a
            href="#"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px',
              background: 'linear-gradient(135deg, #cfa36f, #b8894a)',
              color: '#0a0a0a',
              padding: '1.1rem 2.5rem',
              textDecoration: 'none',
              fontSize: '0.85rem',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              fontWeight: 700,
              fontFamily: 'Inter, sans-serif',
              borderRadius: '2px',
              transition: 'all 0.25s',
              boxShadow: '0 4px 24px rgba(207,163,111,0.25)',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 8px 40px rgba(207,163,111,0.4)';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 4px 24px rgba(207,163,111,0.25)';
            }}
          >
            <Calendar size={16} />
            Book Online
          </a>

          <a
            href="tel:+15555555555"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px',
              background: 'transparent',
              color: 'rgba(255,255,255,0.85)',
              padding: '1.1rem 2.5rem',
              textDecoration: 'none',
              fontSize: '0.85rem',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              fontWeight: 500,
              fontFamily: 'Inter, sans-serif',
              border: '1px solid rgba(255,255,255,0.2)',
              borderRadius: '2px',
              transition: 'all 0.25s',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.borderColor = 'rgba(207,163,111,0.5)';
              e.currentTarget.style.color = '#cfa36f';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)';
              e.currentTarget.style.color = 'rgba(255,255,255,0.85)';
            }}
          >
            <Phone size={16} />
            Call Us
          </a>
        </div>

        {/* Walk-in note */}
        <div
          className="reveal-booking"
          style={{
            textAlign: 'center',
            opacity: 0,
            transform: 'translateY(30px)',
            transition: 'all 0.8s ease 0.3s',
          }}
        >
          <p style={{
            fontSize: '0.78rem',
            color: 'rgba(255,255,255,0.35)',
            fontFamily: 'Inter, sans-serif',
            letterSpacing: '0.08em',
            fontStyle: 'italic',
          }}>
            Walk-ins welcome, subject to availability.
          </p>
        </div>

        {/* Feature cards */}
        <div
          className="reveal-booking"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: '1rem',
            marginTop: '4rem',
            opacity: 0,
            transform: 'translateY(30px)',
            transition: 'all 0.8s ease 0.4s',
          }}
        >
          {[
            { icon: '✦', title: 'Free Consultation', desc: 'Discuss your vision with no obligation' },
            { icon: '✦', title: 'Custom Design', desc: 'One-of-a-kind art, made for you' },
            { icon: '✦', title: 'Aftercare Support', desc: 'Guidance throughout your healing' },
            { icon: '✦', title: 'Touch-Up Policy', desc: 'Complimentary touch-ups included' },
          ].map(({ icon, title, desc }) => (
            <div
              key={title}
              style={{
                padding: '1.5rem',
                background: 'rgba(207,163,111,0.03)',
                border: '1px solid rgba(207,163,111,0.1)',
                borderRadius: '4px',
                textAlign: 'center',
                transition: 'all 0.3s',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = 'rgba(207,163,111,0.07)';
                e.currentTarget.style.borderColor = 'rgba(207,163,111,0.3)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = 'rgba(207,163,111,0.03)';
                e.currentTarget.style.borderColor = 'rgba(207,163,111,0.1)';
              }}
            >
              <div style={{ color: '#cfa36f', fontSize: '1.2rem', marginBottom: '0.5rem' }}>{icon}</div>
              <div style={{
                fontFamily: 'Inter, sans-serif',
                fontWeight: 600,
                fontSize: '0.8rem',
                color: '#fff',
                marginBottom: '0.4rem',
                letterSpacing: '0.05em',
              }}>{title}</div>
              <div style={{
                fontSize: '0.72rem',
                color: 'rgba(255,255,255,0.4)',
                fontFamily: 'Inter, sans-serif',
                lineHeight: 1.5,
              }}>{desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
