import { useState, useEffect, useRef } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const reviews = [
  {
    name: 'Natalie Z.',
    text: 'Chris did an amazing job! Highly recommend his work! Thank you so much Chris, you are such an awesome person.',
    rating: 5,
    artist: 'Chris',
    time: '2 weeks ago',
  },
  {
    name: 'William Maximo Gresham',
    text: 'Amazing price and great atmosphere. Both pieces came out amazing. Will definitely be coming back for more work.',
    rating: 5,
    artist: 'Jade',
    time: '1 month ago',
  },
  {
    name: 'Pranav Nallapati',
    text: 'Super affordable and the work is great. Highly recommend White Rabbit. The whole team is incredibly professional.',
    rating: 5,
    artist: 'Sierra',
    time: '3 weeks ago',
  },
  {
    name: 'Maria Santos',
    text: 'Absolutely stunning fine line work. The studio is clean, professional, and the artists are incredibly talented. My tattoo healed perfectly.',
    rating: 5,
    artist: 'Atraya',
    time: '1 month ago',
  },
  {
    name: 'James K.',
    text: 'I was nervous about my first tattoo, but the team at White Rabbit made me feel so comfortable. The result exceeded all my expectations.',
    rating: 5,
    artist: 'Chris',
    time: '5 days ago',
  },
];

function StarRating({ count }) {
  return (
    <div style={{ display: 'flex', gap: '2px' }}>
      {Array.from({ length: count }).map((_, i) => (
        <Star
          key={i}
          size={14}
          fill="#cfa36f"
          stroke="none"
        />
      ))}
    </div>
  );
}

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const [animating, setAnimating] = useState(false);
  const intervalRef = useRef(null);

  const go = (dir) => {
    if (animating) return;
    setAnimating(true);
    setTimeout(() => {
      setActive(prev => (prev + dir + reviews.length) % reviews.length);
      setAnimating(false);
    }, 250);
    resetInterval();
  };

  const resetInterval = () => {
    clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => go(1), 6000);
  };

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setActive(prev => (prev + 1) % reviews.length);
    }, 6000);
    return () => clearInterval(intervalRef.current);
  }, []);

  const review = reviews[active];

  return (
    <section
      style={{
        padding: '8rem 2rem',
        background: 'linear-gradient(180deg, #0a0a0a 0%, #0f0f0f 50%, #0a0a0a 100%)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Decorative quote marks */}
      <div style={{
        position: 'absolute',
        top: '6rem',
        left: '5%',
        opacity: 0.03,
        pointerEvents: 'none',
      }}>
        <Quote size={200} color="#cfa36f" />
      </div>

      <div style={{ maxWidth: '900px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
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
            Client Stories
            <span style={{ width: '40px', height: '1px', background: '#cfa36f' }} />
          </div>
          <h2 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            fontWeight: 600,
            color: '#fff',
          }}>
            What Our{' '}
            <span style={{
              fontStyle: 'italic',
              background: 'linear-gradient(135deg, #cfa36f, #e0bb8a)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>
              Clients Say
            </span>
          </h2>

          {/* Google rating badge */}
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '10px',
            marginTop: '1.5rem',
            padding: '0.6rem 1.2rem',
            background: 'rgba(207,163,111,0.06)',
            border: '1px solid rgba(207,163,111,0.2)',
            borderRadius: '999px',
          }}>
            <div style={{ display: 'flex', gap: '2px' }}>
              {[...Array(5)].map((_, i) => <Star key={i} size={13} fill="#cfa36f" stroke="none" />)}
            </div>
            <span style={{
              fontSize: '0.75rem',
              color: 'rgba(255,255,255,0.7)',
              fontFamily: 'Inter, sans-serif',
              letterSpacing: '0.05em',
            }}>
              4.9 on Google · 200+ Reviews
            </span>
          </div>
        </div>

        {/* Main review card */}
        <div style={{
          position: 'relative',
          background: 'linear-gradient(160deg, #161616, #1c1c1c)',
          border: '1px solid rgba(207,163,111,0.15)',
          borderRadius: '8px',
          padding: 'clamp(2rem, 5vw, 3.5rem)',
          marginBottom: '2rem',
          boxShadow: '0 20px 60px rgba(0,0,0,0.4)',
        }}>
          {/* Top accent */}
          <div style={{
            position: 'absolute',
            top: 0,
            left: '50%',
            transform: 'translateX(-50%)',
            width: '120px',
            height: '2px',
            background: 'linear-gradient(90deg, transparent, #cfa36f, transparent)',
          }} />

          {/* Quote icon */}
          <div style={{
            position: 'absolute',
            top: '1.5rem',
            right: '1.5rem',
            opacity: 0.12,
          }}>
            <Quote size={40} color="#cfa36f" />
          </div>

          {/* Stars */}
          <div style={{ marginBottom: '1.5rem' }}>
            <StarRating count={review.rating} />
          </div>

          {/* Review text */}
          <p style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 'clamp(1.1rem, 2.5vw, 1.4rem)',
            fontStyle: 'italic',
            color: 'rgba(255,255,255,0.85)',
            lineHeight: 1.75,
            marginBottom: '2rem',
            transition: 'opacity 0.25s ease',
            opacity: animating ? 0 : 1,
          }}>
            "{review.text}"
          </p>

          {/* Reviewer info */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '1rem',
            transition: 'opacity 0.25s ease',
            opacity: animating ? 0 : 1,
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{
                width: '44px',
                height: '44px',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #cfa36f33, #cfa36f66)',
                border: '1px solid rgba(207,163,111,0.3)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: "'Playfair Display', serif",
                fontSize: '1rem',
                color: '#cfa36f',
                fontWeight: 600,
              }}>
                {review.name[0]}
              </div>
              <div>
                <div style={{
                  fontFamily: 'Inter, sans-serif',
                  fontWeight: 600,
                  fontSize: '0.9rem',
                  color: '#fff',
                }}>{review.name}</div>
                <div style={{
                  fontSize: '0.7rem',
                  color: 'rgba(255,255,255,0.4)',
                  fontFamily: 'Inter, sans-serif',
                  letterSpacing: '0.05em',
                }}>
                  Tattooed by {review.artist} · {review.time}
                </div>
              </div>
            </div>

            {/* Google badge */}
            <div style={{
              fontSize: '0.65rem',
              color: 'rgba(255,255,255,0.3)',
              fontFamily: 'Inter, sans-serif',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
            }}>
              Verified Google Review
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '1rem',
        }}>
          <button
            onClick={() => go(-1)}
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              background: 'rgba(207,163,111,0.08)',
              border: '1px solid rgba(207,163,111,0.2)',
              color: '#cfa36f',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'all 0.2s',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.background = 'rgba(207,163,111,0.2)';
              e.currentTarget.style.borderColor = 'rgba(207,163,111,0.5)';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background = 'rgba(207,163,111,0.08)';
              e.currentTarget.style.borderColor = 'rgba(207,163,111,0.2)';
            }}
          >
            <ChevronLeft size={18} />
          </button>

          {/* Dots */}
          <div style={{ display: 'flex', gap: '8px' }}>
            {reviews.map((_, i) => (
              <button
                key={i}
                onClick={() => { setActive(i); resetInterval(); }}
                style={{
                  width: i === active ? '24px' : '6px',
                  height: '6px',
                  borderRadius: '3px',
                  background: i === active ? '#cfa36f' : 'rgba(207,163,111,0.25)',
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  padding: 0,
                }}
              />
            ))}
          </div>

          <button
            onClick={() => go(1)}
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              background: 'rgba(207,163,111,0.08)',
              border: '1px solid rgba(207,163,111,0.2)',
              color: '#cfa36f',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'all 0.2s',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.background = 'rgba(207,163,111,0.2)';
              e.currentTarget.style.borderColor = 'rgba(207,163,111,0.5)';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background = 'rgba(207,163,111,0.08)';
              e.currentTarget.style.borderColor = 'rgba(207,163,111,0.2)';
            }}
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
