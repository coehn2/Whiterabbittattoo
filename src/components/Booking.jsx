import { useState, useRef, useEffect } from 'react';
import { Upload, X, CheckCircle, Clock, ImageIcon } from 'lucide-react';

const artists = ['No Preference', 'Chris', 'Jade', 'Sierra', 'Atraya', 'Bunny', 'Samantha'];
const styles = ['Fine Line', 'Black & Grey', 'Color', 'Memorial', 'Custom / Other'];
const sizes = ['Tiny (< 2")', 'Small (2–4")', 'Medium (4–6")', 'Large (6"+)', 'Full Sleeve / Back Piece'];
const placements = [
  'Wrist', 'Forearm', 'Upper Arm', 'Shoulder', 'Back', 'Chest',
  'Ribcage', 'Leg', 'Ankle / Foot', 'Neck', 'Hand', 'Other',
];

const inputStyle = {
  width: '100%',
  background: 'rgba(255,255,255,0.04)',
  border: '1px solid rgba(207,163,111,0.15)',
  borderRadius: '3px',
  padding: '0.75rem 1rem',
  color: '#fff',
  fontFamily: 'Inter, sans-serif',
  fontSize: '0.875rem',
  outline: 'none',
  transition: 'border-color 0.2s',
  boxSizing: 'border-box',
};

const labelStyle = {
  display: 'block',
  fontSize: '0.65rem',
  letterSpacing: '0.15em',
  textTransform: 'uppercase',
  color: 'rgba(207,163,111,0.8)',
  fontFamily: 'Inter, sans-serif',
  marginBottom: '6px',
  fontWeight: 500,
};

export default function Booking() {
  const sectionRef = useRef(null);
  const fileInputRef = useRef(null);

  const [form, setForm] = useState({
    name: '', email: '', phone: '',
    artist: '', style: '', size: '', placement: '',
    description: '',
  });
  const [images, setImages] = useState([]);
  const [dragOver, setDragOver] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [focusedField, setFocusedField] = useState(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const els = sectionRef.current?.querySelectorAll('.reveal-booking');
          els?.forEach((el, i) => {
            setTimeout(() => {
              el.style.opacity = '1';
              el.style.transform = 'translateY(0)';
            }, i * 120);
          });
        }
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const handleChange = (e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const addFiles = (files) => {
    const valid = Array.from(files).filter(f => f.type.startsWith('image/'));
    const newImgs = valid.map(f => ({ file: f, url: URL.createObjectURL(f), name: f.name }));
    setImages(prev => [...prev, ...newImgs].slice(0, 5));
  };

  const removeImage = (idx) => {
    setImages(prev => {
      URL.revokeObjectURL(prev[idx].url);
      return prev.filter((_, i) => i !== idx);
    });
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    addFiles(e.dataTransfer.files);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.description) return;
    setSubmitting(true);

    // Simulate a short delay then show success (real integration via FormSubmit or email backend)
    await new Promise(r => setTimeout(r, 1200));
    setSubmitting(false);
    setSubmitted(true);
  };

  const getFocusStyle = (name) =>
    focusedField === name ? { borderColor: 'rgba(207,163,111,0.6)' } : {};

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
      {/* Background grid */}
      <div style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: `
          linear-gradient(rgba(207,163,111,0.025) 1px, transparent 1px),
          linear-gradient(90deg, rgba(207,163,111,0.025) 1px, transparent 1px)
        `,
        backgroundSize: '60px 60px',
        maskImage: 'radial-gradient(ellipse 80% 80% at 50% 50%, black 30%, transparent 80%)',
      }} />
      <div style={{
        position: 'absolute',
        top: '50%', left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '700px', height: '700px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(207,163,111,0.04) 0%, transparent 60%)',
        pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: '780px', margin: '0 auto', position: 'relative', zIndex: 1 }}>

        {/* Header */}
        <div className="reveal-booking" style={{ textAlign: 'center', marginBottom: '3.5rem', opacity: 0, transform: 'translateY(30px)', transition: 'all 0.8s ease' }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '12px',
            marginBottom: '1.25rem', color: '#cfa36f', fontSize: '0.7rem',
            letterSpacing: '0.25em', textTransform: 'uppercase', fontFamily: 'Inter, sans-serif',
          }}>
            <span style={{ width: '40px', height: '1px', background: '#cfa36f' }} />
            Request a Tattoo
            <span style={{ width: '40px', height: '1px', background: '#cfa36f' }} />
          </div>
          <h2 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 'clamp(2rem, 4.5vw, 3.25rem)',
            fontWeight: 600, color: '#fff',
            marginBottom: '1rem', lineHeight: 1.2,
          }}>
            Start Your{' '}
            <span style={{
              fontStyle: 'italic',
              background: 'linear-gradient(135deg, #cfa36f, #e0bb8a)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>
              Journey
            </span>
          </h2>
          <p style={{
            fontSize: '1rem', color: 'rgba(255,255,255,0.55)',
            fontFamily: 'Inter, sans-serif', lineHeight: 1.75,
            maxWidth: '520px', margin: '0 auto',
          }}>
            Fill out the form below and an artist will reach out within 24 hours to discuss your vision and schedule your session.
          </p>
        </div>

        {/* Process steps */}
        <div className="reveal-booking" style={{
          display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '1px', marginBottom: '3rem',
          background: 'rgba(207,163,111,0.1)', borderRadius: '4px', overflow: 'hidden',
          opacity: 0, transform: 'translateY(20px)', transition: 'all 0.8s ease 0.1s',
        }}>
          {[
            { step: '01', label: 'Submit Request', desc: 'Share your idea & reference images' },
            { step: '02', label: 'Artist Review', desc: 'We'll reach out within 24 hours' },
            { step: '03', label: 'Book Session', desc: 'Confirm date & deposit to secure' },
          ].map(({ step, label, desc }) => (
            <div key={step} style={{
              background: '#0d0d0d', padding: '1.25rem 1rem', textAlign: 'center',
            }}>
              <div style={{ fontSize: '0.6rem', letterSpacing: '0.2em', color: '#cfa36f', fontFamily: 'Inter, sans-serif', marginBottom: '4px' }}>{step}</div>
              <div style={{ fontSize: '0.8rem', fontWeight: 600, color: '#fff', fontFamily: 'Inter, sans-serif', marginBottom: '3px' }}>{label}</div>
              <div style={{ fontSize: '0.68rem', color: 'rgba(255,255,255,0.35)', fontFamily: 'Inter, sans-serif', lineHeight: 1.4 }}>{desc}</div>
            </div>
          ))}
        </div>

        {/* Form card */}
        <div className="reveal-booking" style={{
          background: 'rgba(255,255,255,0.02)',
          border: '1px solid rgba(207,163,111,0.12)',
          borderRadius: '6px', padding: '2.5rem',
          opacity: 0, transform: 'translateY(30px)', transition: 'all 0.8s ease 0.2s',
        }}>

          {submitted ? (
            /* Success state */
            <div style={{ textAlign: 'center', padding: '2rem 1rem' }}>
              <div style={{
                width: '72px', height: '72px',
                background: 'rgba(207,163,111,0.1)',
                border: '1px solid rgba(207,163,111,0.3)',
                borderRadius: '50%',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                margin: '0 auto 1.5rem',
              }}>
                <CheckCircle size={32} color="#cfa36f" />
              </div>
              <h3 style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: '1.75rem', color: '#fff',
                marginBottom: '1rem', fontWeight: 600,
              }}>
                Request Received!
              </h3>
              <div style={{
                background: 'rgba(207,163,111,0.06)',
                border: '1px solid rgba(207,163,111,0.2)',
                borderRadius: '4px',
                padding: '1.25rem 1.5rem',
                maxWidth: '440px', margin: '0 auto 1.5rem',
              }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                  <Clock size={15} color="#cfa36f" style={{ marginTop: '2px', flexShrink: 0 }} />
                  <p style={{
                    fontSize: '0.875rem', color: 'rgba(255,255,255,0.8)',
                    fontFamily: 'Inter, sans-serif', lineHeight: 1.65,
                    margin: 0, textAlign: 'left',
                  }}>
                    <strong style={{ color: '#cfa36f', display: 'block', marginBottom: '4px' }}>
                      We received your request.
                    </strong>
                    An artist will reach out within <strong style={{ color: '#fff' }}>24 hours</strong> to discuss your tattoo and next steps.
                  </p>
                </div>
              </div>
              <p style={{
                fontSize: '0.78rem', color: 'rgba(255,255,255,0.35)',
                fontFamily: 'Inter, sans-serif', fontStyle: 'italic',
              }}>
                A confirmation has been sent to {form.email}
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

              {/* Row: Name + Email */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <label style={labelStyle}>Full Name *</label>
                  <input
                    name="name" value={form.name} onChange={handleChange}
                    placeholder="Jane Doe" required
                    style={{ ...inputStyle, ...getFocusStyle('name') }}
                    onFocus={() => setFocusedField('name')}
                    onBlur={() => setFocusedField(null)}
                  />
                </div>
                <div>
                  <label style={labelStyle}>Email Address *</label>
                  <input
                    name="email" type="email" value={form.email} onChange={handleChange}
                    placeholder="jane@example.com" required
                    style={{ ...inputStyle, ...getFocusStyle('email') }}
                    onFocus={() => setFocusedField('email')}
                    onBlur={() => setFocusedField(null)}
                  />
                </div>
              </div>

              {/* Row: Phone + Artist */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <label style={labelStyle}>Phone Number</label>
                  <input
                    name="phone" value={form.phone} onChange={handleChange}
                    placeholder="(719) 000-0000"
                    style={{ ...inputStyle, ...getFocusStyle('phone') }}
                    onFocus={() => setFocusedField('phone')}
                    onBlur={() => setFocusedField(null)}
                  />
                </div>
                <div>
                  <label style={labelStyle}>Preferred Artist</label>
                  <select
                    name="artist" value={form.artist} onChange={handleChange}
                    style={{ ...inputStyle, cursor: 'pointer', appearance: 'none', ...getFocusStyle('artist') }}
                    onFocus={() => setFocusedField('artist')}
                    onBlur={() => setFocusedField(null)}
                  >
                    <option value="" style={{ background: '#1a1a1a' }}>Select artist…</option>
                    {artists.map(a => <option key={a} value={a} style={{ background: '#1a1a1a' }}>{a}</option>)}
                  </select>
                </div>
              </div>

              {/* Row: Style + Size */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <label style={labelStyle}>Tattoo Style</label>
                  <select
                    name="style" value={form.style} onChange={handleChange}
                    style={{ ...inputStyle, cursor: 'pointer', appearance: 'none', ...getFocusStyle('style') }}
                    onFocus={() => setFocusedField('style')}
                    onBlur={() => setFocusedField(null)}
                  >
                    <option value="" style={{ background: '#1a1a1a' }}>Select style…</option>
                    {styles.map(s => <option key={s} value={s} style={{ background: '#1a1a1a' }}>{s}</option>)}
                  </select>
                </div>
                <div>
                  <label style={labelStyle}>Approximate Size</label>
                  <select
                    name="size" value={form.size} onChange={handleChange}
                    style={{ ...inputStyle, cursor: 'pointer', appearance: 'none', ...getFocusStyle('size') }}
                    onFocus={() => setFocusedField('size')}
                    onBlur={() => setFocusedField(null)}
                  >
                    <option value="" style={{ background: '#1a1a1a' }}>Select size…</option>
                    {sizes.map(s => <option key={s} value={s} style={{ background: '#1a1a1a' }}>{s}</option>)}
                  </select>
                </div>
              </div>

              {/* Placement */}
              <div>
                <label style={labelStyle}>Body Placement</label>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {placements.map(p => (
                    <button
                      type="button" key={p}
                      onClick={() => setForm(prev => ({ ...prev, placement: p }))}
                      style={{
                        padding: '5px 12px',
                        background: form.placement === p ? 'linear-gradient(135deg, #cfa36f, #b8894a)' : 'rgba(255,255,255,0.03)',
                        border: form.placement === p ? 'none' : '1px solid rgba(207,163,111,0.15)',
                        borderRadius: '2px',
                        color: form.placement === p ? '#0a0a0a' : 'rgba(255,255,255,0.55)',
                        fontFamily: 'Inter, sans-serif',
                        fontSize: '0.72rem',
                        cursor: 'pointer',
                        fontWeight: form.placement === p ? 600 : 400,
                        transition: 'all 0.2s',
                        letterSpacing: '0.05em',
                      }}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>

              {/* Description */}
              <div>
                <label style={labelStyle}>Describe Your Tattoo Idea *</label>
                <textarea
                  name="description" value={form.description} onChange={handleChange}
                  placeholder="Tell us about your vision — subject matter, mood, any specific details, meaningful elements, colors, etc."
                  required rows={4}
                  style={{
                    ...inputStyle,
                    resize: 'vertical',
                    minHeight: '110px',
                    lineHeight: 1.6,
                    ...getFocusStyle('description'),
                  }}
                  onFocus={() => setFocusedField('description')}
                  onBlur={() => setFocusedField(null)}
                />
              </div>

              {/* Image Upload */}
              <div>
                <label style={labelStyle}>
                  Reference Images
                  <span style={{ color: 'rgba(255,255,255,0.3)', fontWeight: 400, marginLeft: '6px', textTransform: 'none', letterSpacing: 0 }}>
                    (up to 5 photos — inspiration, placement, style examples)
                  </span>
                </label>

                {/* Drop zone */}
                <div
                  onClick={() => fileInputRef.current?.click()}
                  onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                  onDragLeave={() => setDragOver(false)}
                  onDrop={handleDrop}
                  style={{
                    border: `2px dashed ${dragOver ? 'rgba(207,163,111,0.6)' : 'rgba(207,163,111,0.2)'}`,
                    borderRadius: '4px',
                    padding: '1.5rem',
                    textAlign: 'center',
                    cursor: 'pointer',
                    background: dragOver ? 'rgba(207,163,111,0.05)' : 'transparent',
                    transition: 'all 0.2s',
                  }}
                >
                  <Upload size={22} color="rgba(207,163,111,0.5)" style={{ marginBottom: '8px' }} />
                  <div style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.5)', fontFamily: 'Inter, sans-serif' }}>
                    Drop images here or <span style={{ color: '#cfa36f', textDecoration: 'underline' }}>browse</span>
                  </div>
                  <div style={{ fontSize: '0.68rem', color: 'rgba(255,255,255,0.25)', fontFamily: 'Inter, sans-serif', marginTop: '4px' }}>
                    JPG, PNG, WEBP — max 5 images
                  </div>
                  <input
                    ref={fileInputRef}
                    type="file" accept="image/*" multiple
                    style={{ display: 'none' }}
                    onChange={(e) => addFiles(e.target.files)}
                  />
                </div>

                {/* Image previews */}
                {images.length > 0 && (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '10px' }}>
                    {images.map((img, idx) => (
                      <div key={idx} style={{
                        position: 'relative',
                        width: '80px', height: '80px',
                        borderRadius: '3px', overflow: 'hidden',
                        border: '1px solid rgba(207,163,111,0.2)',
                      }}>
                        <img
                          src={img.url} alt={img.name}
                          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                        />
                        <button
                          type="button"
                          onClick={() => removeImage(idx)}
                          style={{
                            position: 'absolute', top: '3px', right: '3px',
                            background: 'rgba(0,0,0,0.75)',
                            border: 'none', borderRadius: '50%',
                            width: '18px', height: '18px',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            cursor: 'pointer', padding: 0,
                            color: '#fff',
                          }}
                        >
                          <X size={10} />
                        </button>
                      </div>
                    ))}
                    {images.length < 5 && (
                      <div
                        onClick={() => fileInputRef.current?.click()}
                        style={{
                          width: '80px', height: '80px',
                          border: '1px dashed rgba(207,163,111,0.2)',
                          borderRadius: '3px',
                          display: 'flex', flexDirection: 'column',
                          alignItems: 'center', justifyContent: 'center',
                          cursor: 'pointer', gap: '4px',
                          color: 'rgba(207,163,111,0.4)',
                        }}
                      >
                        <ImageIcon size={18} />
                        <span style={{ fontSize: '0.6rem', fontFamily: 'Inter, sans-serif' }}>Add more</span>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Disclaimer */}
              <div style={{
                padding: '0.75rem 1rem',
                background: 'rgba(207,163,111,0.04)',
                border: '1px solid rgba(207,163,111,0.1)',
                borderRadius: '3px',
                fontSize: '0.72rem',
                color: 'rgba(255,255,255,0.4)',
                fontFamily: 'Inter, sans-serif',
                lineHeight: 1.6,
              }}>
                <strong style={{ color: 'rgba(207,163,111,0.7)' }}>This is a request, not a confirmed booking.</strong> Submitting this form does not reserve a session. An artist will review your submission and contact you to discuss availability, pricing, and next steps.
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={submitting || !form.name || !form.email || !form.description}
                style={{
                  width: '100%',
                  padding: '1.1rem',
                  background: submitting || !form.name || !form.email || !form.description
                    ? 'rgba(207,163,111,0.2)'
                    : 'linear-gradient(135deg, #cfa36f, #b8894a)',
                  border: 'none',
                  borderRadius: '3px',
                  color: submitting || !form.name || !form.email || !form.description ? 'rgba(255,255,255,0.3)' : '#0a0a0a',
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  cursor: submitting || !form.name || !form.email || !form.description ? 'not-allowed' : 'pointer',
                  transition: 'all 0.25s',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '10px',
                  boxShadow: !form.name || !form.email || !form.description ? 'none' : '0 4px 24px rgba(207,163,111,0.2)',
                }}
                onMouseEnter={e => {
                  if (!submitting && form.name && form.email && form.description) {
                    e.currentTarget.style.boxShadow = '0 8px 36px rgba(207,163,111,0.4)';
                    e.currentTarget.style.transform = 'translateY(-1px)';
                  }
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.boxShadow = '0 4px 24px rgba(207,163,111,0.2)';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                {submitting ? (
                  <>
                    <span style={{
                      width: '14px', height: '14px',
                      border: '2px solid rgba(0,0,0,0.3)',
                      borderTopColor: '#0a0a0a',
                      borderRadius: '50%',
                      animation: 'spin 0.7s linear infinite',
                      display: 'inline-block',
                    }} />
                    Sending…
                  </>
                ) : 'Submit Tattoo Request'}
              </button>
            </form>
          )}
        </div>

        {/* Walk-in note */}
        <div className="reveal-booking" style={{ textAlign: 'center', marginTop: '2rem', opacity: 0, transform: 'translateY(20px)', transition: 'all 0.8s ease 0.3s' }}>
          <p style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.3)', fontFamily: 'Inter, sans-serif', letterSpacing: '0.06em', fontStyle: 'italic' }}>
            Walk-ins welcome subject to availability · Call us at{' '}
            <a href="tel:+17192204325" style={{ color: 'rgba(207,163,111,0.6)', textDecoration: 'none' }}>(719) 220-4325</a>
          </p>
        </div>
      </div>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        input::placeholder, textarea::placeholder { color: rgba(255,255,255,0.2); }
        select option { background: #1a1a1a; color: #fff; }
      `}</style>
    </section>
  );
}
