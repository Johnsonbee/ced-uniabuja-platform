import React, { useState, useEffect, useRef, useCallback } from 'react';

// ──────────────────────────────────────────────
// CED LANDING PAGE — Refined v2
// University of Abuja Green Primary: #006633
// Accent Gold: #D4AF37
// ──────────────────────────────────────────────

const SKILLS = [
  { name: 'Web Development', duration: '6 weeks', tagline: 'Build real websites from day one', img: 'web_development_class_in_session.png' },
  { name: 'Fashion & Design', duration: '6 weeks', tagline: 'Sketch, cut, and sew your own collection', img: 'fashion_design_workshop.png' },
  { name: 'Graphic Design', duration: '6 weeks', tagline: 'Create stunning visuals from day one', img: 'graphic_design_studio.png' },
  { name: 'Baking & Pastry', duration: '6 weeks', tagline: 'Master the art of artisan bread', img: 'baking_class_in_session.png' },
  { name: 'Data Analytics', duration: '6 weeks', tagline: 'Turn raw data into real decisions', img: 'data_analytics_lab.png' },
  { name: 'Makeup & Skincare', duration: '6 weeks', tagline: 'Learn professional beauty techniques', img: 'makeup_skincare_workshop.png' },
  { name: 'Photography & Editing', duration: '6 weeks', tagline: 'Capture moments, create stories', img: 'photography_class_outdoor.png' },
  { name: 'Bag Making', duration: '6 weeks', tagline: 'Design and craft leather accessories', img: 'bag_making_workshop.png' },
];

const FACILITATORS = [
  { name: 'Adams Peace', title: 'Baking & Pastry Expert', bio: 'Specializes in artisan bread and pastry techniques.', quote: 'The smell of fresh bread is the smell of possibilitxy.', img: 'facilitator_chioma_nwosu.png' },
  { name: 'Engr. Ibrahim Musa', title: 'Software Designer', bio: 'Specializes in software design and development.', quote: 'The future of technology is in the hands of those who can design it.', img: 'facilitator_ibrahim_musa.png' },
  { name: 'Timothy', title: 'Fashion & Design', bio: "Passionate about sustainable fashion and ethical design practices.", quote: 'Sustainability is not a trend; it\'s a responsibility.', img: 'facilitator_amina_bello.png' },
  { name: 'Dr. Simeon Okonkwo', title: 'Web Development', bio: 'Specializes in web development and user experience design.', quote: 'All code is poetry, but good code is poetry that works.', img: 'facilitator_david_okafor.png' },
  { name: 'Boluwatife Elijah', title: 'Graphic Design Mentor', bio: 'Brand designer for 50+ Nigerian startups. Adobe Certified Expert.', quote: 'Design is thinking made visual.', img: 'facilitator_fatima_yusuf.png' },
];

const GALLERY = [
  { img: 'gallery_sewing_machine_closeup.png', caption: 'Fashion Design Cohort, Jan 2026' },
  { img: 'gallery_group_coding_session.png', caption: 'Web Dev students debugging together' },
  { img: 'gallery_fresh_pastries_oven.png', caption: 'Baking class — first batch out of the oven' },
  { img: 'gallery_makeup_practice_session.png', caption: 'Makeup & Skincare practical session' },
  { img: 'gallery_leather_bag_crafting.png', caption: 'Bag Making — hand-stitching leather' },
  { img: 'gallery_photography_outdoor_shoot.png', caption: 'Photography students on location shoot' },
  { img: 'gallery_data_visualization_poster.png', caption: 'Data Analytics project showcase' },
  { img: 'gallery_graphic_design_critique.png', caption: 'Design critique session' },
];

const EVENTS = [
  { type: 'upcoming', date: '28 JUN', title: 'Digital Skills Bootcamp 2026', desc: 'Intensive 3-day workshop covering web dev, data analytics, and AI basics.', location: 'CED Main Hall, UniAbuja', color: '#006633' },
  { type: 'past', date: '15 MAY', title: 'Fashion Exhibition 2026', desc: 'Student collections showcased to industry buyers and investors.', img: 'event_fashion_exhibition_2026.png' },
  { type: 'upcoming', date: '10 JUL', title: 'Entrepreneurship Pitch Day', desc: 'Students pitch business ideas to a panel of angel investors.', location: 'University Auditorium', color: '#D4AF37' },
  { type: 'past', date: '20 MAR', title: 'CES Tech Fair', desc: 'Annual technology showcase featuring student-built projects.', img: 'event_tech_fair_2026.jpg' },
];

const TESTIMONIALS = [
  { name: 'Amina S.', role: 'Fashion Design Graduate', text: 'I now run a freelance fashion label alongside my studies. CED made it possible.', img: 'testimonial_amina_s.png', now: 'Founder, Amina Stitches' },
  { name: 'Chukwu E.', role: 'Web Development Graduate', text: 'From zero coding knowledge to building websites for clients in 6 weeks. Unreal.', img: 'testimonial_chukwu_e.png', now: 'Freelance Web Developer' },
  { name: 'Halima B.', role: 'Baking & Pastry Graduate', text: "I supply pastries to three cafes in Abuja now. The skills literally paid for my tuition.", img: 'testimonial_halima_b.png', now: "Owner, Halima's Bakes" },
  { name: 'David O.', role: 'Data Analytics Graduate', text: 'Got my first data analyst internship because of the portfolio I built here.', img: 'testimonial_david_o.png', now: 'Data Analyst, TechCorp NG' },
];

const MILESTONES = [
  { year: '2008', label: 'CED Founded', desc: 'Centre established at University of Abuja' },
  { year: '2009', label: 'First Cohort', desc: '120 students trained in inaugural batch' },
  { year: '2019', label: 'University Award', desc: 'Best Entrepreneurship Centre — NUC' },
  { year: '2023', label: '2,000+ Alumni', desc: 'Milestone reached across all programmes' },
  { year: '2025', label: '25 Skills', desc: 'Full vocational catalogue launched' },
  { year: '2026', label: '3,000+ Trained', desc: 'And counting..' },
];

// ============================================
// ANIMATION HOOKS
// ============================================

function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setIsInView(true); observer.disconnect(); } },
      { threshold }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return { ref, isInView };
}

function useCountUp(end: number, duration = 2000) {
  const [count, setCount] = useState(0);
  const { ref, isInView } = useInView(0.3);
  const hasAnimated = useRef(false);
  useEffect(() => {
    if (isInView && !hasAnimated.current) {
      hasAnimated.current = true;
      const startTime = Date.now();
      const animate = () => {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setCount(Math.floor(eased * end));
        if (progress < 1) requestAnimationFrame(animate);
      };
      requestAnimationFrame(animate);
    }
  }, [isInView, end, duration]);
  return { count, ref };
}

// ============================================
// CONSTANTS
// ============================================

const PRIMARY = '#006633';
const DARK = '#004d26';
const GOLD = '#D4AF37';
const CREAM = '#f8f7f4';

// ============================================
// GLOBAL STYLES
// ============================================

const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400;1,600&display=swap');

    *, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }
    html { scroll-behavior: smooth; width: 100%; max-width: 100vw; overflow-x: hidden; }
    body { font-family: 'Inter', sans-serif; background: ${CREAM}; color: #1a1a1a; width: 100%; max-width: 100vw; overflow-x: hidden; -webkit-font-smoothing: antialiased; }

    ::-webkit-scrollbar { width: 6px; }
    ::-webkit-scrollbar-track { background: #f0f0f0; }
    ::-webkit-scrollbar-thumb { background: ${PRIMARY}; border-radius: 3px; }

    @keyframes fadeUp { from { opacity: 0; transform: translateY(32px); } to { opacity: 1; transform: translateY(0); } }
    @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
    @keyframes slideLeft { from { opacity: 0; transform: translateX(-48px); } to { opacity: 1; transform: translateX(0); } }
    @keyframes slideRight { from { opacity: 0; transform: translateX(48px); } to { opacity: 1; transform: translateX(0); } }
    @keyframes scaleUp { from { opacity: 0; transform: scale(0.92); } to { opacity: 1; transform: scale(1); } }
    @keyframes floatY { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }
    @keyframes pulse { 0%,100% { opacity: 1; } 50% { opacity: 0.5; } }
    @keyframes scrollDot { 0% { transform: translateY(0); opacity: 1; } 100% { transform: translateY(12px); opacity: 0; } }
    @keyframes autoSlide { 0% { transform: translateX(0); } 100% { transform: translateX(calc(-340px * 8 - 24px * 8)); } }

    .card-hover { transition: transform 0.28s ease, box-shadow 0.28s ease; }
    .card-hover:hover { transform: translateY(-6px); box-shadow: 0 16px 40px rgba(0,102,51,0.13); }

    .skills-track {
      display: flex;
      gap: 24px;
      animation: autoSlide 32s linear infinite;
      width: max-content;
    }
    .skills-track:hover { animation-play-state: paused; }

    @media (prefers-reduced-motion: reduce) {
      .skills-track { animation: none; }
      * { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; }
    }

    @media (max-width: 768px) {
      .ced-hero-actions {
        flex-direction: column !important;
        gap: 12px !important;
      }
      .ced-hero-btn {
        width: 100% !important;
        justify-content: center !important;
        box-sizing: border-box !important;
      }
    }
  `}</style>
);

// ============================================
// SECTION EYEBROW
// ============================================

const Eyebrow: React.FC<{ children: React.ReactNode; light?: boolean }> = ({ children, light }) => (
  <div style={{
    display: 'inline-block',
    background: light ? 'rgba(212,175,55,0.15)' : 'rgba(0,102,51,0.08)',
    color: light ? GOLD : PRIMARY,
    padding: '5px 14px', borderRadius: 6,
    fontSize: 11, fontWeight: 700, letterSpacing: '1.5px', textTransform: 'uppercase' as const, marginBottom: 16,
  }}>
    {children}
  </div>
);

// ============================================
// NAVBAR
// ============================================

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = ['About', 'Programs', 'Team', 'Gallery', 'Events'];

  return (
    <>
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
        background: scrolled ? 'rgba(255,255,255,0.96)' : 'transparent',
        backdropFilter: scrolled ? 'blur(16px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(0,0,0,0.07)' : 'none',
        transition: 'all 0.35s ease',
      }}>
        <div style={{ maxWidth: 1320, margin: '0 auto', padding: '0 24px', height: scrolled ? 64 : 80, display: 'flex', alignItems: 'center', justifyContent: 'space-between', transition: 'height 0.35s ease' }}>
          <a href="#hero" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
            <div style={{ width: 38, height: 38, borderRadius: 8, background: `linear-gradient(135deg, ${PRIMARY}, ${DARK})`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ color: 'white', fontWeight: 800, fontSize: 17, letterSpacing: '-1px' }}>C</span>
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: 16, color: scrolled ? PRIMARY : 'white', letterSpacing: '-0.3px', transition: 'color 0.3s' }}>CED</div>
              <div style={{ fontSize: 9, color: scrolled ? '#999' : 'rgba(255,255,255,0.6)', fontWeight: 500, letterSpacing: '1.2px', transition: 'color 0.3s' }}>UNIVERSITY OF ABUJA</div>
            </div>
          </a>

          <div className="ced-desktop-nav" style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4, margin: '0 24px' }}>
            {links.map((l) => (
              <a key={l} href={`#${l.toLowerCase()}`} style={{
                textDecoration: 'none', color: scrolled ? '#444' : 'rgba(255,255,255,0.88)',
                fontSize: 14, fontWeight: 500, padding: '7px 14px', borderRadius: 6,
                transition: 'all 0.2s',
              }}
              onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.color = PRIMARY; el.style.background = scrolled ? 'rgba(0,102,51,0.07)' : 'rgba(255,255,255,0.12)'; }}
              onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.color = scrolled ? '#444' : 'rgba(255,255,255,0.88)'; el.style.background = 'transparent'; }}
              >
                {l}
              </a>
            ))}
          </div>

          <a href="/system-notice" className="ced-desktop-login" style={{
            marginLeft: 8,
            border: `1.5px solid ${scrolled ? PRIMARY : 'rgba(255,255,255,0.45)'}`,
            color: scrolled ? '#444' : 'white', padding: '8px 20px', borderRadius: 8,
            fontWeight: 700, fontSize: 13, textDecoration: 'none',
            transition: 'all 0.2s', display: 'inline-block',
          }}
          onMouseEnter={e => {
            const el = e.currentTarget as HTMLElement;
            el.style.background = scrolled ? 'rgba(0,102,51,0.07)' : 'rgba(255,255,255,0.12)';
            el.style.borderColor = scrolled ? PRIMARY : 'rgba(255,255,255,0.7)';
            el.style.color = scrolled ? PRIMARY : 'white';
          }}
          onMouseLeave={e => {
            const el = e.currentTarget as HTMLElement;
            el.style.background = 'transparent';
            el.style.borderColor = scrolled ? 'rgba(0,0,0,0.15)' : 'rgba(255,255,255,0.45)';
            el.style.color = scrolled ? '#444' : 'white';
          }}
          >
            Login
          </a>

          <a href="/system-notice" className="ced-desktop-register" style={{
            marginLeft: 8,
            background: `linear-gradient(135deg, ${GOLD}, #c9a030)`,
            color: '#1a1a1a', padding: '9px 22px', borderRadius: 8,
            fontWeight: 700, fontSize: 13, textDecoration: 'none',
            transition: 'all 0.2s', display: 'inline-block',
          }}
          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = 'translateY(-1px)'; (e.currentTarget as HTMLElement).style.boxShadow = '0 6px 20px rgba(212,175,55,0.35)'; }}
          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = 'translateY(0)'; (e.currentTarget as HTMLElement).style.boxShadow = 'none'; }}
          >
            Register Now
          </a>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="ced-hamburger"
            style={{ display: 'none', background: 'none', border: 'none', cursor: 'pointer', padding: 6, flexDirection: 'column', gap: 5 }}
            aria-label="Toggle menu"
          >
            {[0, 1, 2].map((i) => (
              <span key={i} style={{
                display: 'block', width: 22, height: 2,
                background: scrolled ? '#333' : 'white',
                borderRadius: 2, transition: 'all 0.3s',
                transform: mobileOpen ? (i === 0 ? 'rotate(45deg) translate(5px,5px)' : i === 2 ? 'rotate(-45deg) translate(5px,-5px)' : 'none') : 'none',
                opacity: mobileOpen && i === 1 ? 0 : 1,
              }} />
            ))}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div style={{
        position: 'fixed', inset: 0, zIndex: 999,
        background: `rgba(0,50,25,0.97)`, backdropFilter: 'blur(16px)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 20,
        opacity: mobileOpen ? 1 : 0,
        pointerEvents: mobileOpen ? 'all' : 'none',
        transition: 'opacity 0.3s ease',
      }}>
        {links.map((l) => (
          <a key={l} href={`#${l.toLowerCase()}`} onClick={() => setMobileOpen(false)} style={{
            color: 'white', textDecoration: 'none', fontSize: 26, fontWeight: 600, letterSpacing: '-0.5px',
          }}>{l}</a>
        ))}
        <a href="/system-notice" onClick={() => setMobileOpen(false)} style={{
          border: '1.5px solid rgba(255,255,255,0.45)', color: 'white', padding: '13px 36px',
          borderRadius: 8, fontWeight: 700, fontSize: 16, textDecoration: 'none', marginTop: 12,
          width: '220px', textAlign: 'center', transition: 'all 0.2s',
        }}
        onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.1)'; }}
        onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'transparent'; }}
        >
          Login
        </a>
        <a href="/system-notice" onClick={() => setMobileOpen(false)} style={{
          background: GOLD, color: '#1a1a1a', padding: '13px 36px',
          borderRadius: 8, fontWeight: 700, fontSize: 16, textDecoration: 'none',
          width: '220px', textAlign: 'center',
        }}>
          Register Now
        </a>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .ced-desktop-nav { display: none !important; }
          .ced-hamburger { display: flex !important; }
          .ced-desktop-register { display: none !important; }
          .ced-desktop-login { display: none !important; }
        }
      `}</style>
    </>
  );
};

// ============================================
// SECTION 1: HERO
// ============================================

const HeroSection: React.FC = () => {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => { const t = setTimeout(() => setLoaded(true), 80); return () => clearTimeout(t); }, []);

  return (
    <section id="hero" style={{ position: 'relative', minHeight: '100vh', display: 'flex', alignItems: 'center', overflow: 'hidden' }}>
      {/* Background */}
      <div style={{ position: 'absolute', inset: 0 }}>
        <video autoPlay muted loop playsInline poster="hero_video_poster_frame.png" style={{ width: '100%', height: '100%', objectFit: 'cover' }}>
          <source src="ced_hero_vdeo.mp4" type="video/mp4" />
        </video>
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(150deg, rgba(0,40,20,0.88) 0%, rgba(0,102,51,0.65) 60%, rgba(0,20,10,0.92) 100%)' }} />
      </div>

      {/* Subtle ambient particles */}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden' }}>
        {[...Array(12)].map((_, i) => (
          <div key={i} style={{
            position: 'absolute', borderRadius: '50%',
            width: 3 + (i % 3) * 2, height: 3 + (i % 3) * 2,
            background: 'rgba(212,175,55,0.25)',
            left: `${(i * 8.3) % 100}%`,
            top: `${(i * 13.7) % 100}%`,
            animation: `floatY ${4 + (i % 3)}s ease-in-out infinite`,
            animationDelay: `${i * 0.4}s`,
          }} />
        ))}
      </div>

      <div style={{ position: 'relative', zIndex: 2, maxWidth: 1320, margin: '0 auto', padding: '0 24px', width: '100%' }}>
        <div style={{ maxWidth: 660, paddingTop: 100, paddingBottom: 120 }}>

          {/* <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            border: '1px solid rgba(212,175,55,0.35)', background: 'rgba(212,175,55,0.1)',
            padding: '7px 18px', borderRadius: 6, marginBottom: 36,
            opacity: loaded ? 1 : 0, animation: loaded ? 'fadeUp 0.6s ease forwards' : 'none',
          }}>
            <span style={{ width: 7, height: 7, borderRadius: '50%', background: GOLD, animation: 'pulse 2s infinite' }} />
            <span style={{ color: GOLD, fontSize: 11, fontWeight: 700, letterSpacing: '1.5px', textTransform: 'uppercase' }}>
              Centre for Entrepreneurship Development
            </span>
          </div> */}

          <h1 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 'clamp(1.8rem, 6vw, 4.5rem)',
            fontWeight: 700, color: 'white', lineHeight: 1.08, marginBottom: 22,
            opacity: loaded ? 1 : 0, animation: loaded ? 'fadeUp 0.75s ease forwards 0.18s' : 'none',
            wordBreak: 'break-word',
            overflowWrap: 'break-word',
          }}>
            Center for Enterpreneurship Development and
            <br />
            <span style={{ color: GOLD }}>Students' Mentorship Program.</span>
          </h1>

          <p style={{
            fontSize: 'clamp(1rem, 1.8vw, 1.18rem)', color: 'rgba(255,255,255,0.8)',
            lineHeight: 1.75, marginBottom: 48, maxWidth: 520,
            opacity: loaded ? 1 : 0, animation: loaded ? 'fadeUp 0.75s ease forwards 0.32s' : 'none',
          }}>
            Learn by doing. Leave with a skill that pays. CED, University of Abuja —
            where ambition meets real-world training.
          </p>

          <div className="ced-hero-actions" style={{
            display: 'flex', gap: 14, flexWrap: 'wrap',
            opacity: loaded ? 1 : 0, animation: loaded ? 'fadeUp 0.75s ease forwards 0.46s' : 'none',
          }}>
            {/* Primary button */}
            <a href="#skills" className="ced-hero-btn" style={{
              background: `linear-gradient(135deg, ${GOLD}, #c9a030)`,
              color: '#1a1a1a', padding: '14px 32px', borderRadius: 8,
              fontWeight: 700, fontSize: 15, textDecoration: 'none',
              display: 'inline-flex', alignItems: 'center', gap: 8,
              transition: 'all 0.25s ease',
            }}
            onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.transform = 'translateY(-2px)'; el.style.boxShadow = '0 10px 30px rgba(212,175,55,0.35)'; }}
            onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.transform = 'translateY(0)'; el.style.boxShadow = 'none'; }}
            >
              Explore Programs
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </a>

            {/* Secondary button */}
            <a href="/system-notice" className="ced-hero-btn" style={{
              background: 'transparent', color: 'white',
              padding: '14px 32px', borderRadius: 8, fontWeight: 600, fontSize: 15,
              textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 8,
              border: '1.5px solid rgba(255,255,255,0.45)',
              transition: 'all 0.25s ease',
            }}
            onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.background = 'rgba(255,255,255,0.1)'; el.style.borderColor = 'rgba(255,255,255,0.7)'; }}
            onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.background = 'transparent'; el.style.borderColor = 'rgba(255,255,255,0.45)'; }}
            >
              Register Now
            </a>
          </div>

          {/* Stats row */}
          {/* <div style={{
            display: 'flex', gap: 32, marginTop: 72, flexWrap: 'wrap',
            opacity: loaded ? 1 : 0, animation: loaded ? 'fadeUp 0.75s ease forwards 0.6s' : 'none',
          }}>
            {[
              { value: '3,000+', label: 'Students Trained' },
              { value: '25', label: 'Vocational Skills' },
              { value: '90%', label: 'Placement Rate' },
            ].map((s, i) => (
              <div key={s.label} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                {i > 0 && <div style={{ width: 1, height: 32, background: 'rgba(255,255,255,0.15)', marginRight: 22 }} />}
                <div>
                  <div style={{ color: 'white', fontWeight: 800, fontSize: 22, letterSpacing: '-0.5px' }}>{s.value}</div>
                  <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: 12, fontWeight: 500, marginTop: 1 }}>{s.label}</div>
                </div>
              </div>
            ))}
          </div> */}
        </div>
      </div>

      {/* Scroll indicator */}
      <div style={{
        position: 'absolute', bottom: 32, left: '50%', transform: 'translateX(-50%)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, zIndex: 2,
        opacity: loaded ? 1 : 0, animation: loaded ? 'fadeIn 1s ease forwards 1s' : 'none',
      }}>
        <div style={{ width: 1, height: 40, background: 'linear-gradient(to bottom, transparent, rgba(255,255,255,0.3))' }} />
        <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: 10, letterSpacing: '2px', fontWeight: 600 }}>SCROLL</span>
      </div>
    </section>
  );
};

// ============================================
// SECTION: SKILL VIDEO SHOWCASE
// ============================================

const SkillVideoSection: React.FC = () => {
  const { ref, isInView } = useInView(0.05);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play()
        .then(() => setIsPlaying(true))
        .catch(err => console.log("Playback blocked by browser:", err));
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  const handleTimeUpdate = () => {
    if (!videoRef.current) return;
    setCurrentTime(videoRef.current.currentTime);
    if (videoRef.current.duration) {
      setProgress((videoRef.current.currentTime / videoRef.current.duration) * 100);
    }
  };

  const handleLoadedMetadata = () => {
    if (!videoRef.current) return;
    setDuration(videoRef.current.duration);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!videoRef.current) return;
    const seekTime = (Number(e.target.value) / 100) * duration;
    videoRef.current.currentTime = seekTime;
    setProgress(Number(e.target.value));
  };

  const formatTime = (time: number) => {
    if (isNaN(time)) return '0:00';
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

  return (
    <section id="skill-video" ref={ref} style={{ padding: '96px 24px', background: '#fff', position: 'relative', overflow: 'hidden' }}>
      <div style={{ maxWidth: 1320, margin: '0 auto' }}>
        {/* Header */}
        <div style={{
          textAlign: 'center', marginBottom: 48,
          opacity: isInView ? 1 : 0, animation: isInView ? 'fadeUp 0.75s ease forwards' : 'none',
        }}>
          <Eyebrow>CED in Action</Eyebrow>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700, color: '#1a1a1a', marginBottom: 14 }}>
            Experience the <span style={{ color: PRIMARY }}>Training Firsthand</span>
          </h2>
          <p style={{ fontSize: 16, color: '#666', maxWidth: 540, margin: '0 auto', lineHeight: 1.75 }}>
            Watch how our students master vocational programs and build practical careers.
          </p>
        </div>

        {/* Video Player Container */}
        <div style={{
          maxWidth: 1000, margin: '0 auto', position: 'relative',
          borderRadius: 20, overflow: 'hidden', background: '#000',
          boxShadow: '0 25px 60px rgba(0,102,51,0.15)',
          border: '1px solid rgba(0,102,51,0.1)',
          opacity: isInView ? 1 : 0, animation: isInView ? 'scaleUp 0.75s ease forwards 0.15s' : 'none',
        }}
        className="group"
        >
          <video
            ref={videoRef}
            src="ced_skill_video.mp4"
            loop
            onClick={togglePlay}
            onTimeUpdate={handleTimeUpdate}
            onLoadedMetadata={handleLoadedMetadata}
            style={{ width: '100%', height: 'auto', display: 'block', cursor: 'pointer' }}
          />

          {/* Large Overlay Play Button when paused */}
          {!isPlaying && (
            <button
              onClick={togglePlay}
              style={{
                position: 'absolute', inset: 0, margin: 'auto',
                width: 80, height: 80, borderRadius: '50%',
                background: `linear-gradient(135deg, ${GOLD}, #c9a030)`,
                border: 'none', cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: '0 8px 30px rgba(212,175,55,0.4)',
                transition: 'all 0.3s ease', zIndex: 3,
                paddingLeft: 4,
              }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = 'scale(1.1)'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = 'scale(1)'; }}
            >
              <svg width="32" height="32" viewBox="0 0 24 24" fill="#1a1a1a"><path d="M8 5v14l11-7z"/></svg>
            </button>
          )}

          {/* Custom Controls Bar */}
          <div style={{
            position: 'absolute', bottom: 0, left: 0, right: 0,
            background: 'linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.4) 70%, transparent 100%)',
            padding: '24px 20px 16px', display: 'flex', flexDirection: 'column', gap: 12,
            transition: 'opacity 0.3s ease', zIndex: 2,
          }}>
            {/* Seek Bar */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <span style={{ color: 'rgba(255,255,255,0.8)', fontSize: 12, fontFamily: 'monospace' }}>{formatTime(currentTime)}</span>
              <input
                type="range"
                min="0"
                max="100"
                value={progress}
                onChange={handleSeek}
                style={{
                  flex: 1, height: 4, borderRadius: 2, outline: 'none', cursor: 'pointer',
                  accentColor: GOLD, background: 'rgba(255,255,255,0.2)',
                }}
              />
              <span style={{ color: 'rgba(255,255,255,0.8)', fontSize: 12, fontFamily: 'monospace' }}>{formatTime(duration)}</span>
            </div>

            {/* Buttons Row */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <button
                  onClick={togglePlay}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'white', padding: 4 }}
                >
                  {isPlaying ? (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>
                  ) : (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
                  )}
                </button>
              </div>

              <button
                onClick={toggleMute}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'white', padding: 4, display: 'flex', alignItems: 'center' }}
              >
                {isMuted ? (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M11 5L6 9H2v6h4l5 4V5zM23 9l-6 6M17 9l6 6"/></svg>
                ) : (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M11 5L6 9H2v6h4l5 4V5zM15.54 8.46a5 5 0 0 1 0 7.07M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// ============================================
// SECTION 2: THE CED STORY
// ============================================

const StorySection: React.FC = () => {
  const { ref, isInView } = useInView(0.08);
  const studentsCount = useCountUp(3000, 2500);
  const skillsCount = useCountUp(25, 2000);
  const alumniCount = useCountUp(90, 2000);

  return (
    <section id="about" ref={ref} style={{ padding: '96px 24px', background: CREAM, position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: -120, right: -120, width: 500, height: 500, borderRadius: '50%', background: 'radial-gradient(circle, rgba(0,102,51,0.04) 0%, transparent 70%)', pointerEvents: 'none' }} />

      <div style={{ maxWidth: 1320, margin: '0 auto' }}>
        {/* Top: Director photo + heading side by side */}
        <div style={{
          display: 'grid', gridTemplateColumns: '420px 1fr',
          gap: 56, alignItems: 'flex-start', marginBottom: 72,
        }} className="ced-story-top">
          {/* Photo */}
          <div style={{
            opacity: isInView ? 1 : 0,
            animation: isInView ? 'slideLeft 0.75s ease forwards' : 'none',
            position: 'relative',
          }}>
            <div style={{ borderRadius: 16, overflow: 'hidden', boxShadow: '0 24px 64px rgba(0,102,51,0.13)' }}>
              <img
                src="director_james_adeyemi_portrait.png"
                alt="Prof. Adeniran Lateef Ariyo — CED Director"
                style={{ width: '100%', height: 480, objectFit: 'cover', display: 'block' }}
              />
              <div style={{
                position: 'absolute', bottom: 0, left: 0, right: 0,
                background: 'linear-gradient(transparent, rgba(0,30,15,0.88))',
                padding: '64px 28px 28px',
              }}>
                <p style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, color: 'white', fontStyle: 'italic', lineHeight: 1.5, marginBottom: 10 }}>
                  &ldquo;We turn ambition into ability.&rdquo;
                </p>
                <span style={{ color: GOLD, fontSize: 12, fontWeight: 700 }}>— Prof. Adeniran Lateef Ariyo, Centre Director</span>
              </div>
            </div>
            <div style={{
              position: 'absolute', top: -16, right: -16,
              background: `linear-gradient(135deg, ${PRIMARY}, ${DARK})`,
              color: 'white', padding: '18px 22px', borderRadius: 12,
              opacity: isInView ? 1 : 0,
              animation: isInView ? 'scaleUp 0.6s ease forwards 0.4s' : 'none',
            }}>
              <div style={{ fontSize: 26, fontWeight: 800 }}>8+</div>
              <div style={{ fontSize: 11, opacity: 0.85 }}>Years of Impact</div>
            </div>
          </div>

          {/* Heading + stats + body */}
          <div style={{
            opacity: isInView ? 1 : 0,
            animation: isInView ? 'slideRight 0.75s ease forwards 0.15s' : 'none',
            paddingTop: 8,
          }}>
            <Eyebrow>Our Story</Eyebrow>
            <h2 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 'clamp(2rem, 3.5vw, 2.9rem)',
              fontWeight: 700, color: '#1a1a1a', lineHeight: 1.15, marginBottom: 20,
            }}>
              Not a classroom.<br />
              <span style={{ color: PRIMARY }}>A workshop.</span> A lab. A studio.
            </h2>
            <p style={{ fontSize: 16, color: '#555', lineHeight: 1.8, marginBottom: 16 }}>
              CED is where University of Abuja students learn by doing — and leave with a skill that pays.
              From sewing floors to code labs, every session is hands-on and industry-led.
            </p>
            <p style={{ fontSize: 16, color: '#555', lineHeight: 1.8, marginBottom: 36 }}>
              Founded in 2018, we&apos;ve grown from a single-room training space into a nationally recognized
              hub for vocational excellence. We believe every student deserves more than a degree — they deserve a livelihood.
            </p>

            {/* Stats */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, marginBottom: 0 }}>
              {[
                { ref: studentsCount.ref, val: `${studentsCount.count.toLocaleString()}+`, label: 'Students Trained' },
                { ref: skillsCount.ref, val: `${skillsCount.count}`, label: 'Vocational Skills' },
                { ref: alumniCount.ref, val: `${alumniCount.count}%`, label: 'Placement Rate' },
              ].map((s) => (
                <div key={s.label} ref={s.ref} style={{
                  background: 'white', padding: '20px 16px', borderRadius: 12,
                  textAlign: 'center', border: '1px solid rgba(0,0,0,0.06)',
                }}>
                  <div style={{ fontSize: 28, fontWeight: 800, color: PRIMARY, letterSpacing: '-0.5px' }}>{s.val}</div>
                  <div style={{ fontSize: 12, color: '#999', marginTop: 4, fontWeight: 500 }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Milestones — horizontal timeline */}
        <div style={{
          opacity: isInView ? 1 : 0,
          animation: isInView ? 'fadeUp 0.75s ease forwards 0.5s' : 'none',
        }}>
          <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, fontWeight: 600, color: '#1a1a1a', marginBottom: 32, textAlign: 'center' }}>
            How we got here
          </h3>
          <div className="ced-timeline">
            {MILESTONES.map((m, i) => (
              <div key={m.year} className={`ced-timeline-item ${i === 0 ? 'is-first' : ''} ${i === MILESTONES.length - 1 ? 'is-last' : ''}`}>
                {/* Connector line */}
                <div className="ced-timeline-line" />
                {/* Dot */}
                <div className="ced-timeline-dot" />
                {/* Content */}
                <div className="ced-timeline-content">
                  <div className="ced-timeline-year">{m.year}</div>
                  <div className="ced-timeline-label">{m.label}</div>
                  <div className="ced-timeline-desc">{m.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        /* Desktop styles (default) */
        .ced-timeline {
          display: flex;
          gap: 0;
          overflow-x: auto;
          padding-bottom: 8px;
          -webkit-overflow-scrolling: touch;
        }
        .ced-timeline-item {
          flex: 1 0 160px;
          position: relative;
          padding-top: 28px;
          padding-right: 16px;
        }
        .ced-timeline-line {
          position: absolute;
          top: 11px;
          left: 0;
          right: 0;
          height: 2px;
          background: linear-gradient(to right, ${PRIMARY}, ${GOLD});
        }
        .ced-timeline-item.is-first .ced-timeline-line {
          left: 16px;
        }
        .ced-timeline-item.is-last .ced-timeline-line {
          background: transparent;
          display: none;
        }
        .ced-timeline-dot {
          position: absolute;
          top: 4px;
          left: 50%;
          transform: translateX(-50%);
          width: 16px;
          height: 16px;
          border-radius: 50%;
          background: ${PRIMARY};
          border: 3px solid white;
          box-shadow: 0 0 0 2px ${PRIMARY};
          z-index: 1;
        }
        .ced-timeline-item.is-first .ced-timeline-dot {
          left: 12px;
          transform: none;
        }
        .ced-timeline-item.is-last .ced-timeline-dot {
          background: ${GOLD};
          box-shadow: 0 0 0 2px ${GOLD};
        }
        .ced-timeline-content {
          text-align: center;
        }
        .ced-timeline-item.is-first .ced-timeline-content {
          padding-left: 4px;
          text-align: left;
        }
        .ced-timeline-year {
          font-size: 11px;
          font-weight: 700;
          color: ${PRIMARY};
          letter-spacing: 0.5px;
        }
        .ced-timeline-label {
          font-size: 14px;
          font-weight: 700;
          color: #1a1a1a;
          margin-top: 4px;
          line-height: 1.3;
        }
        .ced-timeline-desc {
          font-size: 12px;
          color: #888;
          margin-top: 4px;
          line-height: 1.5;
        }

        /* Responsive overrides */
        @media (max-width: 960px) {
          .ced-story-top { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 640px) {
          .ced-timeline {
            flex-direction: column;
            gap: 0;
            overflow-x: visible;
            padding-bottom: 0;
            margin-left: 8px;
          }
          .ced-timeline-item {
            flex: none;
            width: 100%;
            padding-top: 0;
            padding-right: 0;
            padding-left: 32px;
            padding-bottom: 28px;
            box-sizing: border-box;
          }
          .ced-timeline-line {
            left: 7px;
            top: 8px;
            bottom: -8px;
            width: 2px;
            height: auto;
            right: auto !important;
            background: linear-gradient(to bottom, ${PRIMARY}, ${GOLD}) !important;
            display: block !important;
          }
          .ced-timeline-item.is-first .ced-timeline-line {
            left: 7px !important;
          }
          .ced-timeline-item.is-last .ced-timeline-line {
            display: none !important;
          }
          .ced-timeline-dot,
          .ced-timeline-item.is-first .ced-timeline-dot {
            left: 0 !important;
            transform: none !important;
            top: 0 !important;
          }
          .ced-timeline-content,
          .ced-timeline-item.is-first .ced-timeline-content {
            text-align: left !important;
            padding-left: 0 !important;
            margin-top: -2px;
          }
        }
      `}</style>
    </section>
  );
};

// ============================================
// SECTION 3: SKILLS THAT PAY — Auto-slide every 5s
// ============================================

const SkillsSection: React.FC = () => {
  const { ref, isInView } = useInView(0.05);
  const CARD_WIDTH = 320;
  const GAP = 24;
  const CARD_STEP = CARD_WIDTH + GAP;

  // Duplicate for infinite effect
  const infiniteSkills = [...SKILLS, ...SKILLS];

  const [activeIndex, setActiveIndex] = useState(0);
  const [animated, setAnimated] = useState(true);
  const trackRef = useRef<HTMLDivElement>(null);

  const totalVisible = 3;
  const loopPoint = SKILLS.length; // reset threshold

  // Auto-advance every 3s
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex(prev => prev + 1);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // When we hit the duplicate set, silently reset to real set
  useEffect(() => {
    if (activeIndex >= loopPoint) {
      // Wait for transition to finish, then snap back without animation
      const timeout = setTimeout(() => {
        setAnimated(false);
        setActiveIndex(activeIndex - loopPoint);
      }, 620);
      return () => clearTimeout(timeout);
    }
  }, [activeIndex, loopPoint]);

  // Re-enable animation after silent reset
  useEffect(() => {
    if (!animated) {
      const timeout = setTimeout(() => setAnimated(true), 50);
      return () => clearTimeout(timeout);
    }
  }, [animated]);

  const prev = () => setActiveIndex(i => (i <= 0 ? loopPoint - 1 : i - 1));
  const next = () => setActiveIndex(i => i + 1);

  const dotIndex = activeIndex % SKILLS.length;
  const maxDots = SKILLS.length - totalVisible + 1;

  return (
    <section id="programs" ref={ref} style={{ padding: '96px 0', background: '#fff', overflow: 'hidden' }}>
      <div style={{ maxWidth: 1320, margin: '0 auto', padding: '0 24px' }}>
        {/* Header */}
        <div style={{
          display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between',
          marginBottom: 40, flexWrap: 'wrap', gap: 20,
          opacity: isInView ? 1 : 0,
          animation: isInView ? 'fadeUp 0.75s ease forwards' : 'none',
        }}>
          <div>
            <Eyebrow>Our Programs</Eyebrow>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700, color: '#1a1a1a', marginBottom: 10 }}>
              Skills That <span style={{ color: PRIMARY }}>Pay</span>
            </h2>
            <p style={{ fontSize: 16, color: '#666', maxWidth: 480, lineHeight: 1.75 }}>
              25 hands-on programmes designed to turn your passion into a profession.
              Open to every registered student.
            </p>
          </div>

          {/* Prev / Next */}
          <div style={{ display: 'flex', gap: 10, alignSelf: 'flex-end', paddingBottom: 4 }}>
            <button onClick={prev} style={{
              width: 44, height: 44, borderRadius: 8, border: '1.5px solid #e0e0e0',
              background: 'white', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              transition: 'all 0.2s',
            }}
            onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.borderColor = PRIMARY; el.style.background = 'rgba(0,102,51,0.05)'; }}
            onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.borderColor = '#e0e0e0'; el.style.background = 'white'; }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={PRIMARY} strokeWidth="2.5"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
            </button>
            <button onClick={next} style={{
              width: 44, height: 44, borderRadius: 8, border: '1.5px solid #e0e0e0',
              background: 'white', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              transition: 'all 0.2s',
            }}
            onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.borderColor = PRIMARY; el.style.background = 'rgba(0,102,51,0.05)'; }}
            onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.borderColor = '#e0e0e0'; el.style.background = 'white'; }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={PRIMARY} strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </button>
          </div>
        </div>

        {/* Slider viewport */}
        <div style={{ overflow: 'hidden', position: 'relative' }}>
          <div
            ref={trackRef}
            className="skills-slider-track"
            style={{
              display: 'flex',
              gap: GAP,
              ['--active-index' as any]: activeIndex,
              ['--card-step' as any]: `${CARD_STEP}px`,
              transform: `translateX(calc(-1 * var(--active-index) * var(--card-step)))`,
              transition: animated ? 'transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)' : 'none',
              willChange: 'transform',
            }}
          >
            {infiniteSkills.map((skill, i) => (
              <div
                key={`${skill.name}-${i}`}
                className="card-hover"
                style={{
                  minWidth: CARD_WIDTH, flex: `0 0 ${CARD_WIDTH}px`,
                  borderRadius: 14, overflow: 'hidden',
                  background: 'white', border: '1px solid rgba(0,0,0,0.07)',
                  boxShadow: '0 2px 16px rgba(0,0,0,0.05)',
                  opacity: isInView ? 1 : 0,
                  animation: isInView ? `fadeUp 0.55s ease forwards ${(i % SKILLS.length) * 0.07}s` : 'none',
                }}
              >
                <div style={{ position: 'relative', height: 220, overflow: 'hidden', background: '#e8f5e9' }}>
                  <img
                    src={skill.img}
                    alt={skill.name}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', transition: 'transform 0.4s ease' }}
                    onMouseEnter={e => { (e.target as HTMLImageElement).style.transform = 'scale(1.06)'; }}
                    onMouseLeave={e => { (e.target as HTMLImageElement).style.transform = 'scale(1)'; }}
                  />
                  <div style={{
                    position: 'absolute', top: 14, left: 14,
                    background: PRIMARY, color: 'white',
                    padding: '4px 12px', borderRadius: 5,
                    fontSize: 11, fontWeight: 700, letterSpacing: '0.3px',
                  }}>
                    {skill.duration}
                  </div>
                </div>
                <div style={{ padding: '20px 22px 24px' }}>
                  <h3 style={{ fontSize: 17, fontWeight: 700, color: '#1a1a1a', marginBottom: 6, letterSpacing: '-0.2px' }}>{skill.name}</h3>
                  <p style={{ fontSize: 13, color: '#777', lineHeight: 1.6, marginBottom: 16 }}>{skill.tagline}</p>
                  <a href="/system-notice" style={{
                    display: 'inline-flex', alignItems: 'center', gap: 6,
                    color: PRIMARY, fontSize: 13, fontWeight: 700, textDecoration: 'none',
                    borderBottom: `1.5px solid ${PRIMARY}`, paddingBottom: 1,
                    transition: 'opacity 0.2s',
                  }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.opacity = '0.65'; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.opacity = '1'; }}
                  >
                    Enroll Now
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Dot indicators */}
        <div style={{ display: 'flex', gap: 7, justifyContent: 'center', marginTop: 32 }}>
          {Array.from({ length: maxDots }).map((_, i) => (
            <button key={i} onClick={() => setActiveIndex(i)} style={{
              width: i === dotIndex ? 24 : 8,
              height: 8, borderRadius: 4, border: 'none', cursor: 'pointer', padding: 0,
              background: i === dotIndex ? PRIMARY : '#e0e0e0',
              transition: 'all 0.3s ease',
            }} />
          ))}
        </div>

        {/* See all link */}
        <div style={{ textAlign: 'center', marginTop: 36 }}>
          <a href="/programs" style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            color: PRIMARY, fontWeight: 700, fontSize: 14, textDecoration: 'none',
            padding: '11px 28px', borderRadius: 8, border: `1.5px solid ${PRIMARY}`,
            transition: 'all 0.25s',
          }}
          onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.background = PRIMARY; el.style.color = 'white'; }}
          onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.background = 'transparent'; el.style.color = PRIMARY; }}
          >
            See all 25 skills
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </a>
        </div>
      </div>

      <style>{`
        @media (max-width: 640px) {
          .skills-slider-track {
            --card-step: 304px !important;
          }
          .skills-slider-track > div {
            min-width: 280px !important;
            flex: 0 0 280px !important;
          }
        }
      `}</style>
    </section>
  );
};
// ============================================
// SECTION 4: THE TEAM
// ============================================

const TeamSection: React.FC = () => {
  const { ref, isInView } = useInView(0.05);

  return (
    <section id="team" ref={ref} style={{ padding: '96px 24px', background: CREAM }}>
      <div style={{ maxWidth: 1320, margin: '0 auto' }}>
        <div style={{
          textAlign: 'center', marginBottom: 52,
          opacity: isInView ? 1 : 0, animation: isInView ? 'fadeUp 0.75s ease forwards' : 'none',
        }}>
          <Eyebrow>Our Team</Eyebrow>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700, color: '#1a1a1a', marginBottom: 14 }}>
            Practitioners, <span style={{ color: PRIMARY }}>Not Just Teachers</span>
          </h2>
          <p style={{ fontSize: 16, color: '#666', maxWidth: 540, margin: '0 auto', lineHeight: 1.75 }}>
            Our facilitators are industry professionals who bring real-world experience into every session.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(270px, 1fr))',
          gap: 24,
        }}>
          {FACILITATORS.map((p, i) => (
            <div key={p.name} className="card-hover" style={{
              background: 'white', borderRadius: 14, overflow: 'hidden',
              border: '1px solid rgba(0,0,0,0.07)',
              opacity: isInView ? 1 : 0,
              animation: isInView ? `fadeUp 0.55s ease forwards ${i * 0.08}s` : 'none',
            }}>
              <div style={{ position: 'relative', height: 270, overflow: 'hidden', background: '#e8f5e9' }}>
                <img
                  src={p.img} alt={p.name}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', transition: 'transform 0.4s ease' }}
                  onMouseEnter={e => { (e.target as HTMLImageElement).style.transform = 'scale(1.06)'; }}
                  onMouseLeave={e => { (e.target as HTMLImageElement).style.transform = 'scale(1)'; }}
                />
                <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: 'linear-gradient(transparent, rgba(0,30,15,0.84))', padding: '40px 18px 16px' }}>
                  <h3 style={{ color: 'white', fontSize: 16, fontWeight: 700, marginBottom: 2 }}>{p.name}</h3>
                  <p style={{ color: GOLD, fontSize: 12, fontWeight: 600 }}>{p.title}</p>
                </div>
              </div>
              <div style={{ padding: '18px 18px 20px' }}>
                <p style={{ fontSize: 13, color: '#666', lineHeight: 1.65, marginBottom: 12 }}>{p.bio}</p>
                <div style={{ padding: '10px 14px', background: 'rgba(0,102,51,0.04)', borderRadius: 8, borderLeft: `3px solid ${GOLD}` }}>
                  <p style={{ fontSize: 12.5, color: '#666', fontStyle: 'italic', lineHeight: 1.6 }}>&ldquo;{p.quote}&rdquo;</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ============================================
// SECTION 5: GALLERY
// ============================================

const GallerySection: React.FC = () => {
  const { ref, isInView } = useInView(0.05);
  const [lightbox, setLightbox] = useState<{ img: string; caption: string } | null>(null);

  return (
    <section id="gallery" ref={ref} style={{ padding: '96px 24px', background: '#0a1f12', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, opacity: 0.025, backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '36px 36px', pointerEvents: 'none' }} />

      <div style={{ maxWidth: 1320, margin: '0 auto', position: 'relative', zIndex: 1 }}>
        <div style={{
          textAlign: 'center', marginBottom: 52,
          opacity: isInView ? 1 : 0, animation: isInView ? 'fadeUp 0.75s ease forwards' : 'none',
        }}>
          <Eyebrow light>Gallery</Eyebrow>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700, color: 'white', marginBottom: 14 }}>
            This Is Where It <span style={{ color: GOLD }}>Happens</span>
          </h2>
          <p style={{ fontSize: 16, color: 'rgba(255,255,255,0.55)', maxWidth: 480, margin: '0 auto', lineHeight: 1.75 }}>
            Real students. Real projects. Real progress.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gridAutoRows: 200, gap: 14 }} className="ced-gallery-grid">
          {GALLERY.map((item, i) => {
            const wide = i === 0 || i === 3 || i === 6;
            return (
              <div key={i} onClick={() => setLightbox(item)} style={{
                gridColumn: wide ? 'span 2' : 'span 1',
                gridRow: wide ? 'span 2' : 'span 1',
                borderRadius: 12, overflow: 'hidden', position: 'relative', cursor: 'pointer',
                background: '#1a3a28',
                opacity: isInView ? 1 : 0,
                animation: isInView ? `scaleUp 0.55s ease forwards ${i * 0.07}s` : 'none',
              }}>
                <img src={item.img} alt={item.caption} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', transition: 'transform 0.4s ease' }} />
                <div
                  style={{ position: 'absolute', inset: 0, background: 'linear-gradient(transparent 45%, rgba(0,20,10,0.85))', display: 'flex', alignItems: 'flex-end', padding: 16, opacity: 0, transition: 'opacity 0.28s' }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.opacity = '1'; (e.currentTarget.previousElementSibling as HTMLImageElement).style.transform = 'scale(1.06)'; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.opacity = '0'; (e.currentTarget.previousElementSibling as HTMLImageElement).style.transform = 'scale(1)'; }}
                >
                  <p style={{ color: 'white', fontSize: 13, fontWeight: 600, lineHeight: 1.4 }}>{item.caption}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {lightbox && (
        <div onClick={() => setLightbox(null)} style={{
          position: 'fixed', inset: 0, zIndex: 2000,
          background: 'rgba(0,0,0,0.93)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24,
          animation: 'fadeIn 0.25s ease',
        }}>
          <div style={{ maxWidth: 960, width: '100%', position: 'relative' }} onClick={e => e.stopPropagation()}>
            <img src={lightbox.img} alt={lightbox.caption} style={{ width: '100%', maxHeight: '80vh', objectFit: 'contain', borderRadius: 10 }} />
            <p style={{ color: 'rgba(255,255,255,0.7)', textAlign: 'center', marginTop: 14, fontSize: 14 }}>{lightbox.caption}</p>
            <button onClick={() => setLightbox(null)} style={{
              position: 'absolute', top: -44, right: 0,
              background: 'rgba(255,255,255,0.1)', border: 'none', color: 'white',
              width: 36, height: 36, borderRadius: '50%', cursor: 'pointer', fontSize: 20, lineHeight: 1,
            }}>×</button>
          </div>
        </div>
      )}

      <style>{`
  @media (max-width: 768px) {
    .ced-gallery-grid { grid-template-columns: repeat(2, 1fr) !important; grid-auto-rows: 140px !important; }
    .ced-gallery-grid > div { grid-column: span 1 !important; grid-row: span 1 !important; }
  }
`}</style>

// AFTER
<style>{`
  @media (max-width: 768px) {
    .ced-gallery-grid {
      grid-template-columns: repeat(2, 1fr) !important;
      grid-auto-rows: 130px !important;
    }
    .ced-gallery-grid > div {
      grid-column: span 1 !important;
      grid-row: span 1 !important;
    }
    /* Cards 0, 3, 6 go full-width and tall — same logic as desktop wide cards */
    .ced-gallery-grid > div:nth-child(1),
    .ced-gallery-grid > div:nth-child(4),
    .ced-gallery-grid > div:nth-child(7) {
      grid-column: span 2 !important;
      grid-row: span 2 !important;
    }
  }
`}</style>
    </section>
  );
};

// ============================================
// SECTION 6: EVENTS
// ============================================

const EventsSection: React.FC = () => {
  const { ref, isInView } = useInView(0.08);

  return (
    <section id="events" ref={ref} style={{ padding: '96px 24px', background: CREAM }}>
      <div style={{ maxWidth: 1320, margin: '0 auto' }}>
        <div style={{
          textAlign: 'center', marginBottom: 52,
          opacity: isInView ? 1 : 0, animation: isInView ? 'fadeUp 0.75s ease forwards' : 'none',
        }}>
          <Eyebrow>Events & Activities</Eyebrow>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700, color: '#1a1a1a', marginBottom: 14 }}>
            Never Miss a <span style={{ color: PRIMARY }}>Moment</span>
          </h2>
          <p style={{ fontSize: 16, color: '#666', maxWidth: 480, margin: '0 auto', lineHeight: 1.75 }}>CED events are where skills meet the world.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 24 }} className="ced-events-grid">
          {EVENTS.map((ev, i) => (
            <div key={ev.title} className="card-hover" style={{
              background: 'white', borderRadius: 14, overflow: 'hidden',
              border: '1px solid rgba(0,0,0,0.07)',
              display: 'flex', flexDirection: ev.type === 'past' ? 'column' : 'row',
              opacity: isInView ? 1 : 0, animation: isInView ? `fadeUp 0.55s ease forwards ${i * 0.12}s` : 'none',
            }}>
              {ev.type === 'past' ? (
                <>
                  <div style={{ position: 'relative', height: 200, overflow: 'hidden', background: '#1a3a28' }}>
                    <img src={ev.img} alt={ev.title} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                    <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(transparent 25%, rgba(0,20,10,0.87))', display: 'flex', alignItems: 'flex-end', padding: 22 }}>
                      <div>
                        <span style={{ display: 'inline-block', background: 'rgba(255,255,255,0.15)', color: 'rgba(255,255,255,0.9)', padding: '3px 10px', borderRadius: 4, fontSize: 10, fontWeight: 700, letterSpacing: '1px', marginBottom: 8 }}>PAST EVENT</span>
                        <h3 style={{ color: 'white', fontSize: 18, fontWeight: 700, marginBottom: 3 }}>{ev.title}</h3>
                        <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 12 }}>{ev.date}</p>
                      </div>
                    </div>
                  </div>
                  <div style={{ padding: '18px 22px 22px' }}>
                    <p style={{ fontSize: 14, color: '#555', lineHeight: 1.7, marginBottom: 12 }}>{ev.desc}</p>
                    <a href="#gallery" style={{ color: PRIMARY, fontWeight: 700, fontSize: 13, textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                      See Photos →
                    </a>
                  </div>
                </>
              ) : (
                <>
                  <div style={{
                    background: ev.color === PRIMARY ? `linear-gradient(135deg, ${PRIMARY}, ${DARK})` : `linear-gradient(135deg, ${GOLD}, #c9a030)`,
                    padding: '28px 24px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                    minWidth: 120, textAlign: 'center',
                  }}>
                    <div style={{ fontSize: 26, fontWeight: 800, color: 'white', lineHeight: 1 }}>{ev.date.split(' ')[0]}</div>
                    <div style={{ fontSize: 13, fontWeight: 600, color: 'rgba(255,255,255,0.8)', marginTop: 4 }}>{ev.date.split(' ')[1]}</div>
                  </div>
                  <div style={{ padding: '22px 24px 24px', flex: 1 }}>
                    <span style={{ display: 'inline-block', background: 'rgba(0,102,51,0.08)', color: PRIMARY, padding: '3px 10px', borderRadius: 4, fontSize: 10, fontWeight: 700, letterSpacing: '1px', marginBottom: 12 }}>UPCOMING</span>
                    <h3 style={{ fontSize: 17, fontWeight: 700, color: '#1a1a1a', marginBottom: 8 }}>{ev.title}</h3>
                    <p style={{ fontSize: 13, color: '#666', lineHeight: 1.65, marginBottom: 14 }}>{ev.desc}</p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 16 }}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#999" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
                      <span style={{ fontSize: 12, color: '#999' }}>{ev.location}</span>
                    </div>
                    <a href="/system-notice" style={{
                      display: 'inline-block', background: PRIMARY, color: 'white',
                      padding: '9px 22px', borderRadius: 8, fontWeight: 600, fontSize: 13, textDecoration: 'none',
                      transition: 'background 0.2s',
                    }}
                    onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = DARK; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = PRIMARY; }}
                    >
                      Register Interest
                    </a>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .ced-events-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
};

// ============================================
// SECTION 7: REGISTER / CTA
// ============================================

const RegisterSection: React.FC = () => {
  const { ref, isInView } = useInView(0.08);
  const [current, setCurrent] = useState(0);
  const [countdown, setCountdown] = useState({ days: 0, hours: 0, minutes: 0 });

  useEffect(() => {
    const id = setInterval(() => setCurrent(p => (p + 1) % TESTIMONIALS.length), 5000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const target = new Date();
    target.setDate(target.getDate() + 18);
    target.setHours(9, 0, 0, 0);
    const update = () => {
      const diff = target.getTime() - Date.now();
      if (diff > 0) {
        setCountdown({
          days: Math.floor(diff / 86400000),
          hours: Math.floor((diff % 86400000) / 3600000),
          minutes: Math.floor((diff % 3600000) / 60000),
        });
      }
    };
    update();
    const id = setInterval(update, 60000);
    return () => clearInterval(id);
  }, []);

  return (
    <section id="register" ref={ref} style={{
      padding: '96px 24px',
      background: `linear-gradient(145deg, ${PRIMARY} 0%, ${DARK} 55%, #081811 100%)`,
      position: 'relative', overflow: 'hidden',
    }}>
      <div style={{ position: 'absolute', top: -180, right: -180, width: 500, height: 500, borderRadius: '50%', background: 'rgba(212,175,55,0.05)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: -80, left: -80, width: 360, height: 360, borderRadius: '50%', background: 'rgba(255,255,255,0.02)', pointerEvents: 'none' }} />

      <div style={{ maxWidth: 1320, margin: '0 auto', position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 72, alignItems: 'center' }} className="ced-register-grid">
          {/* Left */}
          <div style={{ opacity: isInView ? 1 : 0, animation: isInView ? 'slideLeft 0.75s ease forwards' : 'none' }}>
            <Eyebrow light>Your Future Starts Here</Eyebrow>
             <h2 style={{
              fontFamily: "'Playfair Display', serif", fontSize: 'clamp(1.8rem, 5vw, 3.5rem)',
              fontWeight: 700, color: 'white', lineHeight: 1.1, marginBottom: 20,
              wordBreak: 'break-word',
              overflowWrap: 'break-word',
            }}>
              Ready to build<br />your <span style={{ color: GOLD }}>future</span>?
            </h2>
            <p style={{ fontSize: 16, color: 'rgba(255,255,255,0.75)', lineHeight: 1.8, marginBottom: 36 }}>
              Join 3,000+ students who have transformed their university experience into a career launchpad.
              The next cohort starts soon.
            </p>

            {/* Countdown */}
            <div style={{ display: 'flex', gap: 12, marginBottom: 40 }}>
              {[
                { v: countdown.days, l: 'Days' },
                { v: countdown.hours, l: 'Hours' },
                { v: countdown.minutes, l: 'Mins' },
              ].map(({ v, l }) => (
                <div key={l} style={{
                  background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: 10, padding: '14px 20px', textAlign: 'center', minWidth: 76,
                }}>
                  <div style={{ fontSize: 26, fontWeight: 800, color: GOLD, letterSpacing: '-0.5px' }}>{String(v).padStart(2, '0')}</div>
                  <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.45)', textTransform: 'uppercase', letterSpacing: '1px', marginTop: 2 }}>{l}</div>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
              <a href="/system-notice" style={{
                display: 'inline-flex', alignItems: 'center', gap: 10,
                background: `linear-gradient(135deg, ${GOLD}, #f0d070)`,
                color: '#1a1a1a', padding: '15px 36px', borderRadius: 8,
                fontWeight: 800, fontSize: 15, textDecoration: 'none',
                transition: 'all 0.25s ease',
              }}
              onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.transform = 'translateY(-2px)'; el.style.boxShadow = '0 10px 32px rgba(212,175,55,0.35)'; }}
              onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.transform = 'translateY(0)'; el.style.boxShadow = 'none'; }}
              >
                Register as a Student
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </a>
            </div>

            <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.35)', marginTop: 16 }}>
              Already registered?{' '}
              <a href="/system-notice" style={{ color: GOLD, textDecoration: 'none', fontWeight: 600 }}>Log in here</a>
            </p>
          </div>

          {/* Right: Testimonials */}
          <div style={{ opacity: isInView ? 1 : 0, animation: isInView ? 'slideRight 0.75s ease forwards 0.2s' : 'none' }}>
            <div style={{
              background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: 16, padding: 36, backdropFilter: 'blur(12px)',
            }}>
              <div style={{ display: 'flex', gap: 3, marginBottom: 22 }}>
                {[...Array(5)].map((_, i) => (
                  <svg key={i} width="18" height="18" viewBox="0 0 24 24" fill={GOLD}><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
                ))}
              </div>

              <div style={{ minHeight: 140, position: 'relative' }}>
                {TESTIMONIALS.map((t, i) => (
                  <div key={t.name} style={{
                    position: i === current ? 'relative' : 'absolute',
                    opacity: i === current ? 1 : 0,
                    transition: 'opacity 0.5s ease',
                    top: 0, left: 0, right: 0,
                    pointerEvents: i === current ? 'auto' : 'none',
                  }}>
                    <p style={{ fontFamily: "'Playfair Display', serif", fontSize: 19, color: 'white', lineHeight: 1.65, fontStyle: 'italic', marginBottom: 22 }}>
                      &ldquo;{t.text}&rdquo;
                    </p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                      <img src={t.img} alt={t.name} style={{ width: 50, height: 50, borderRadius: '50%', objectFit: 'cover', border: `2px solid ${GOLD}` }} />
                      <div>
                        <div style={{ color: 'white', fontWeight: 700, fontSize: 15 }}>{t.name}</div>
                        <div style={{ color: 'rgba(255,255,255,0.45)', fontSize: 12 }}>{t.role}</div>
                        <div style={{ color: GOLD, fontSize: 11, fontWeight: 700, marginTop: 2 }}>{t.now}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', gap: 7, marginTop: 28, justifyContent: 'center' }}>
                {TESTIMONIALS.map((_, i) => (
                  <button key={i} onClick={() => setCurrent(i)} style={{
                    width: 8, height: 8, borderRadius: '50%', border: 'none', cursor: 'pointer',
                    background: i === current ? GOLD : 'rgba(255,255,255,0.2)',
                    transition: 'all 0.25s', padding: 0,
                  }} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .ced-register-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
        }
      `}</style>
    </section>
  );
};

// ============================================
// FOOTER
// ============================================

const Footer: React.FC = () => (
  <footer style={{ background: '#081811', padding: '56px 24px 28px' }}>
    <div style={{ maxWidth: 1320, margin: '0 auto' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: 36, marginBottom: 40 }} className="ced-footer-grid">
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 18 }}>
            <div style={{ width: 36, height: 36, borderRadius: 8, background: `linear-gradient(135deg, ${PRIMARY}, ${DARK})`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ color: 'white', fontWeight: 800, fontSize: 15 }}>C</span>
            </div>
            <div>
              <div style={{ color: 'white', fontWeight: 700, fontSize: 15 }}>CED</div>
              <div style={{ color: 'rgba(255,255,255,0.35)', fontSize: 9, letterSpacing: '1px' }}>UNIVERSITY OF ABUJA</div>
            </div>
          </div>
          <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: 13, lineHeight: 1.75, maxWidth: 280 }}>
            Centre for Entrepreneurship Development — empowering students with vocational skills since 2018.
          </p>
        </div>

        {[
          { title: 'Quick Links', items: ['Home', 'About', 'Programs', 'Gallery', 'Events'].map(l => ({ label: l, href: `#${l.toLowerCase()}` })) },
          { title: 'Programs', items: ['Web Development', 'Fashion Design', 'Baking', 'Data Analytics', 'Graphic Design'].map(l => ({ label: l, href: '#programs' })) },
        ].map(col => (
          <div key={col.title}>
            <h4 style={{ color: 'rgba(255,255,255,0.7)', fontSize: 11, fontWeight: 700, marginBottom: 18, textTransform: 'uppercase', letterSpacing: '1.2px' }}>{col.title}</h4>
            {col.items.map(item => (
              <a key={item.label} href={item.href} style={{ display: 'block', color: 'rgba(255,255,255,0.4)', textDecoration: 'none', fontSize: 13, marginBottom: 10, transition: 'color 0.2s' }}
                onMouseEnter={e => { (e.target as HTMLElement).style.color = GOLD; }}
                onMouseLeave={e => { (e.target as HTMLElement).style.color = 'rgba(255,255,255,0.4)'; }}
              >
                {item.label}
              </a>
            ))}
          </div>
        ))}

        <div>
          <h4 style={{ color: 'rgba(255,255,255,0.7)', fontSize: 11, fontWeight: 700, marginBottom: 18, textTransform: 'uppercase', letterSpacing: '1.2px' }}>Contact</h4>
          <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: 13, lineHeight: 2 }}>
            <div>University of Abuja</div>
            <div>Main Campus, Gwagwalada</div>
            <div>Abuja, Nigeria</div>
            <div style={{ marginTop: 8 }}>ced@uniabuja.edu.ng</div>
            <div>+234 803 XXX XXXX</div>
          </div>
        </div>
      </div>

      <div style={{ borderTop: '1px solid rgba(255,255,255,0.07)', paddingTop: 22, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 14 }}>
        <div style={{ color: 'rgba(255,255,255,0.25)', fontSize: 12 }}>
          © 2026 Centre for Entrepreneurship Development, University of Abuja.
        </div>
        <div style={{ display: 'flex', gap: 20 }}>
          {[{ l: 'Staff Login', h: '/system-notice' }, { l: 'Privacy Policy', h: '/privacy' }].map(({ l, h }) => (
            <a key={l} href={h} style={{ color: 'rgba(255,255,255,0.25)', fontSize: 12, textDecoration: 'none', transition: 'color 0.2s' }}
              onMouseEnter={e => { (e.target as HTMLElement).style.color = GOLD; }}
              onMouseLeave={e => { (e.target as HTMLElement).style.color = 'rgba(255,255,255,0.25)'; }}
            >
              {l}
            </a>
          ))}
        </div>
      </div>
    </div>

    <style>{`
      @media (max-width: 768px) {
        .ced-footer-grid { grid-template-columns: 1fr 1fr !important; }
      }
      @media (max-width: 480px) {
        .ced-footer-grid { grid-template-columns: 1fr !important; }
      }
    `}</style>
  </footer>
);

// ============================================
// MOBILE RESPONSIVE OVERRIDES
// ============================================

const MobileStyles = () => (
  <style>{`
    @media (max-width: 640px) {
      /* Hero */
      section#hero > div:nth-child(3) { padding-top: 0 !important; padding-bottom: 0 !important; }
      section#hero > div:nth-child(3) > div { padding-top: 100px !important; padding-bottom: 80px !important; }

      /* Story */
      .ced-story-top { grid-template-columns: 1fr !important; }

      /* Skills */
      .skills-slider-track > div { min-width: 280px !important; }

      /* Gallery */
      .ced-gallery-grid {
        grid-template-columns: 1fr 1fr !important;
        grid-auto-rows: 130px !important;
      }
      .ced-gallery-grid > div { grid-column: span 1 !important; grid-row: span 1 !important; }

      /* Events */
      .ced-events-grid { grid-template-columns: 1fr !important; }
      .ced-events-grid > div { flex-direction: column !important; }

      /* Register */
      .ced-register-grid { grid-template-columns: 1fr !important; gap: 36px !important; }
    }
  `}</style>
);

// ============================================
// ROOT
// ============================================

const CEDLandingPage: React.FC = () => (
  <>
    <GlobalStyles />
    <MobileStyles />
    <Navbar />
    <HeroSection />
    <SkillVideoSection />
    <StorySection />
    <SkillsSection />
    <TeamSection />
    <GallerySection />
    <EventsSection />
    <RegisterSection />
    <Footer />
  </>
);

export default CEDLandingPage;
