// pages/index.js
import Head from "next/head";
import { useState, useEffect } from "react";

export default function Home() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <>
      <Head>
        <title>RoadSoS — Emergency Road Assistance</title>
        <meta name="description" content="AI-powered emergency road assistance via WhatsApp" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true" />
        <link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:ital,wght@0,300;0,400;0,500;1,300&display=swap" rel="stylesheet" />
      </Head>

      <style jsx global>{`
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        :root {
          --red: #FF2D2D;
          --red-dark: #CC0000;
          --orange: #FF6B00;
          --yellow: #FFD600;
          --black: #0A0A0A;
          --dark: #111111;
          --card: #181818;
          --border: rgba(255,255,255,0.08);
          --text: #F0F0F0;
          --muted: #888888;
          --green: #00E676;
          --white: #FFFFFF;
        }

        html { scroll-behavior: smooth; }

        body {
          background: var(--black);
          color: var(--text);
          font-family: 'DM Sans', sans-serif;
          overflow-x: hidden;
        }

        .syne { font-family: 'Syne', sans-serif; }

        /* NOISE OVERLAY */
        body::before {
          content: '';
          position: fixed;
          inset: 0;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.03'/%3E%3C/svg%3E");
          pointer-events: none;
          z-index: 9999;
          opacity: 0.4;
        }

        /* NAV */
        nav {
          position: fixed;
          top: 0; left: 0; right: 0;
          z-index: 100;
          padding: 1.2rem 2rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          background: rgba(10,10,10,0.8);
          backdrop-filter: blur(20px);
          border-bottom: 1px solid var(--border);
        }

        .logo {
          font-family: 'Syne', sans-serif;
          font-weight: 800;
          font-size: 1.4rem;
          letter-spacing: -0.02em;
          color: var(--white);
        }

        .logo span { color: var(--red); }

        .nav-badge {
          background: var(--red);
          color: white;
          font-size: 0.7rem;
          font-weight: 600;
          padding: 0.25rem 0.7rem;
          border-radius: 999px;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          animation: pulse 2s infinite;
        }

        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.6; }
        }

        /* HERO */
        .hero {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 8rem 2rem 4rem;
          position: relative;
          overflow: hidden;
        }

        .hero-glow {
          position: absolute;
          width: 600px;
          height: 600px;
          background: radial-gradient(circle, rgba(255,45,45,0.15) 0%, transparent 70%);
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          pointer-events: none;
        }

        .hero-tag {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: rgba(255,45,45,0.1);
          border: 1px solid rgba(255,45,45,0.3);
          color: var(--red);
          font-size: 0.75rem;
          font-weight: 600;
          padding: 0.4rem 1rem;
          border-radius: 999px;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          margin-bottom: 2rem;
          animation: fadeUp 0.6s ease both;
        }

        .hero h1 {
          font-family: 'Syne', sans-serif;
          font-size: clamp(3rem, 8vw, 7rem);
          font-weight: 800;
          line-height: 0.95;
          letter-spacing: -0.03em;
          margin-bottom: 1.5rem;
          animation: fadeUp 0.6s 0.1s ease both;
        }

        .hero h1 .accent { color: var(--red); }
        .hero h1 .accent2 { color: var(--orange); }

        .hero-sub {
          font-size: clamp(1rem, 2vw, 1.2rem);
          color: var(--muted);
          max-width: 560px;
          line-height: 1.6;
          margin-bottom: 3rem;
          animation: fadeUp 0.6s 0.2s ease both;
          font-weight: 300;
        }

        .hero-actions {
          display: flex;
          gap: 1rem;
          flex-wrap: wrap;
          justify-content: center;
          animation: fadeUp 0.6s 0.3s ease both;
        }

        .btn-primary {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: var(--red);
          color: white;
          font-family: 'Syne', sans-serif;
          font-weight: 700;
          font-size: 0.95rem;
          padding: 0.9rem 2rem;
          border-radius: 8px;
          text-decoration: none;
          transition: all 0.2s;
          letter-spacing: 0.02em;
        }

        .btn-primary:hover {
          background: var(--red-dark);
          transform: translateY(-2px);
          box-shadow: 0 8px 30px rgba(255,45,45,0.4);
        }

        .btn-ghost {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: transparent;
          color: var(--text);
          font-family: 'Syne', sans-serif;
          font-weight: 600;
          font-size: 0.95rem;
          padding: 0.9rem 2rem;
          border-radius: 8px;
          text-decoration: none;
          border: 1px solid var(--border);
          transition: all 0.2s;
        }

        .btn-ghost:hover {
          border-color: rgba(255,255,255,0.3);
          background: rgba(255,255,255,0.05);
        }

        /* STATS BAR */
        .stats-bar {
          width: 100%;
          max-width: 800px;
          margin: 4rem auto 0;
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1px;
          background: var(--border);
          border: 1px solid var(--border);
          border-radius: 12px;
          overflow: hidden;
          animation: fadeUp 0.6s 0.4s ease both;
        }

        .stat {
          background: var(--dark);
          padding: 1.5rem;
          text-align: center;
        }

        .stat-num {
          font-family: 'Syne', sans-serif;
          font-size: 2rem;
          font-weight: 800;
          color: var(--white);
          display: block;
        }

        .stat-num span { color: var(--red); }

        .stat-label {
          font-size: 0.8rem;
          color: var(--muted);
          margin-top: 0.2rem;
          display: block;
        }

        /* HOW IT WORKS */
        .section {
          padding: 6rem 2rem;
          max-width: 1100px;
          margin: 0 auto;
        }

        .section-label {
          font-size: 0.75rem;
          font-weight: 600;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: var(--red);
          margin-bottom: 1rem;
        }

        .section-title {
          font-family: 'Syne', sans-serif;
          font-size: clamp(2rem, 4vw, 3.5rem);
          font-weight: 800;
          line-height: 1.05;
          letter-spacing: -0.02em;
          margin-bottom: 1rem;
        }

        .section-sub {
          color: var(--muted);
          font-size: 1.05rem;
          max-width: 500px;
          line-height: 1.6;
          font-weight: 300;
        }

        /* STEPS */
        .steps {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
          gap: 1.5rem;
          margin-top: 4rem;
        }

        .step-card {
          background: var(--card);
          border: 1px solid var(--border);
          border-radius: 16px;
          padding: 2rem;
          position: relative;
          transition: all 0.3s;
        }

        .step-card:hover {
          border-color: rgba(255,45,45,0.3);
          transform: translateY(-4px);
          box-shadow: 0 20px 40px rgba(0,0,0,0.4);
        }

        .step-num {
          font-family: 'Syne', sans-serif;
          font-size: 3.5rem;
          font-weight: 800;
          color: rgba(255,45,45,0.15);
          line-height: 1;
          margin-bottom: 1rem;
          display: block;
        }

        .step-icon {
          font-size: 2rem;
          margin-bottom: 1rem;
          display: block;
        }

        .step-title {
          font-family: 'Syne', sans-serif;
          font-weight: 700;
          font-size: 1.1rem;
          margin-bottom: 0.5rem;
        }

        .step-desc {
          color: var(--muted);
          font-size: 0.9rem;
          line-height: 1.6;
          font-weight: 300;
        }

        /* SERVICES GRID */
        .services-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
          gap: 1rem;
          margin-top: 4rem;
        }

        .service-chip {
          background: var(--card);
          border: 1px solid var(--border);
          border-radius: 12px;
          padding: 1.5rem 1rem;
          text-align: center;
          transition: all 0.3s;
        }

        .service-chip:hover {
          border-color: rgba(255,45,45,0.4);
          background: rgba(255,45,45,0.05);
        }

        .service-chip .icon { font-size: 2.2rem; display: block; margin-bottom: 0.6rem; }
        .service-chip .name {
          font-family: 'Syne', sans-serif;
          font-weight: 600;
          font-size: 0.85rem;
        }

        /* WHATSAPP MOCKUP */
        .mockup-section {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          align-items: center;
        }

        @media (max-width: 768px) {
          .mockup-section { grid-template-columns: 1fr; }
        }

        .phone-mockup {
          background: #1A1A1A;
          border: 1px solid var(--border);
          border-radius: 24px;
          padding: 1.5rem;
          max-width: 320px;
          margin: 0 auto;
        }

        .phone-header {
          display: flex;
          align-items: center;
          gap: 0.8rem;
          padding-bottom: 1rem;
          border-bottom: 1px solid var(--border);
          margin-bottom: 1rem;
        }

        .phone-avatar {
          width: 36px;
          height: 36px;
          background: var(--red);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.1rem;
        }

        .phone-name {
          font-family: 'Syne', sans-serif;
          font-weight: 700;
          font-size: 0.9rem;
        }

        .phone-status {
          font-size: 0.72rem;
          color: var(--green);
        }

        .chat-bubble {
          border-radius: 12px;
          padding: 0.7rem 1rem;
          font-size: 0.82rem;
          line-height: 1.5;
          margin-bottom: 0.6rem;
          max-width: 90%;
        }

        .chat-bubble.user {
          background: #005C4B;
          color: white;
          margin-left: auto;
          border-bottom-right-radius: 4px;
        }

        .chat-bubble.bot {
          background: #202C33;
          color: var(--text);
          border-bottom-left-radius: 4px;
        }

        .chat-time {
          font-size: 0.65rem;
          color: var(--muted);
          text-align: right;
          margin-top: 0.2rem;
        }

        /* TECH STACK */
        .tech-grid {
          display: flex;
          flex-wrap: wrap;
          gap: 1rem;
          margin-top: 3rem;
        }

        .tech-badge {
          background: var(--card);
          border: 1px solid var(--border);
          border-radius: 8px;
          padding: 0.6rem 1.2rem;
          font-size: 0.85rem;
          font-weight: 500;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          color: var(--text);
        }

        /* FOOTER */
        footer {
          border-top: 1px solid var(--border);
          padding: 3rem 2rem;
          text-align: center;
          color: var(--muted);
          font-size: 0.85rem;
          font-weight: 300;
        }

        footer strong { color: var(--text); font-weight: 600; }

        /* ANIMATIONS */
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        /* DIVIDER */
        .divider {
          height: 1px;
          background: var(--border);
          max-width: 1100px;
          margin: 0 auto;
        }

        /* ALERT BAND */
        .alert-band {
          background: rgba(255,45,45,0.08);
          border-top: 1px solid rgba(255,45,45,0.2);
          border-bottom: 1px solid rgba(255,45,45,0.2);
          padding: 0.8rem 2rem;
          text-align: center;
          font-size: 0.82rem;
          color: rgba(255,100,100,0.9);
          letter-spacing: 0.02em;
        }

        @media (max-width: 640px) {
          .stats-bar { grid-template-columns: 1fr; }
          .hero-actions { flex-direction: column; align-items: center; }
        }
      `}</style>

      {/* NAV */}
      <nav>
        <div className="logo syne">Road<span>SoS</span></div>
        <div className="nav-badge">🔴 Live</div>
      </nav>

      {/* ALERT BAND */}
      <div className="alert-band" style={{ marginTop: "60px" }}>
        🚨 In a real emergency, always call <strong>112</strong> (India) or your local emergency number first
      </div>

      {/* HERO */}
      <section className="hero">
        <div className="hero-glow" />
        <div className="hero-tag">🏆 IIT Madras Road Safety Hackathon 2026</div>
        <h1 className="syne">
          Emergency help<br />
          <span className="accent">in seconds,</span><br />
          <span className="accent2">not minutes.</span>
        </h1>
        <p className="hero-sub">
          RoadSoS is an AI-powered WhatsApp chatbot that instantly finds hospitals, police stations, ambulances & rescue services near accident sites — anywhere in the world.
        </p>
        <div className="hero-actions">
          <a href="https://wa.me/14155238886?text=Hello" className="btn-primary" target="_blank">
            💬 Try on WhatsApp
          </a>
          <a href="#how-it-works" className="btn-ghost">
            See How It Works ↓
          </a>
        </div>

        {/* STATS */}
        <div className="stats-bar">
          <div className="stat">
            <span className="stat-num">{"<"}<span>10s</span></span>
            <span className="stat-label">Average response time</span>
          </div>
          <div className="stat">
            <span className="stat-num"><span>6+</span></span>
            <span className="stat-label">Service types found</span>
          </div>
          <div className="stat">
            <span className="stat-num"><span>🌍</span> Global</span>
            <span className="stat-label">Works in any country</span>
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* HOW IT WORKS */}
      <section className="section" id="how-it-works">
        <div className="section-label">How It Works</div>
        <h2 className="section-title syne">Three steps.<br />Life-saving speed.</h2>
        <p className="section-sub">No app download. No sign-up. Just WhatsApp — the app already on every phone.</p>

        <div className="steps">
          {[
            { n: "01", icon: "💬", title: "Message RoadSoS", desc: "Send any message like \"accident\" or \"I need help\" to the RoadSoS WhatsApp number." },
            { n: "02", icon: "📍", title: "Share Your Location", desc: "Tap the attachment icon and share your current GPS location. Works in rural areas too." },
            { n: "03", icon: "🆘", title: "Get Instant Results", desc: "Receive the nearest hospitals, police stations, towing services with direct Maps links — in under 10 seconds." },
            { n: "04", icon: "🔄", title: "Ask for More", desc: "Need a puncture shop or fuel? Just ask. RoadSoS remembers your location for follow-up queries." },
          ].map((s) => (
            <div className="step-card" key={s.n}>
              <span className="step-num">{s.n}</span>
              <span className="step-icon">{s.icon}</span>
              <div className="step-title syne">{s.title}</div>
              <div className="step-desc">{s.desc}</div>
            </div>
          ))}
        </div>
      </section>

      <div className="divider" />

      {/* SERVICES */}
      <section className="section">
        <div className="section-label">Coverage</div>
        <h2 className="section-title syne">Every service you<br />need at the roadside.</h2>

        <div className="services-grid">
          {[
            { icon: "🏥", name: "Trauma Centres" },
            { icon: "👮", name: "Police Stations" },
            { icon: "🚑", name: "Ambulance Services" },
            { icon: "🚗", name: "Towing & Rescue" },
            { icon: "🔧", name: "Puncture Shops" },
            { icon: "⛽", name: "Fuel Stations" },
          ].map((s) => (
            <div className="service-chip" key={s.name}>
              <span className="icon">{s.icon}</span>
              <span className="name syne">{s.name}</span>
            </div>
          ))}
        </div>
      </section>

      <div className="divider" />

      {/* MOCKUP + COPY */}
      <section className="section">
        <div className="mockup-section">
          <div>
            <div className="section-label">Live Demo</div>
            <h2 className="section-title syne">See it in<br />action.</h2>
            <p className="section-sub" style={{ marginBottom: "2rem" }}>
              A real conversation with RoadSoS. Within seconds of sharing location, the user receives nearby hospitals and police stations with Google Maps links.
            </p>
            <div className="tech-grid">
              {["WhatsApp API", "Claude AI", "Google Places", "Next.js", "Twilio", "Vercel"].map((t) => (
                <div className="tech-badge" key={t}>⚡ {t}</div>
              ))}
            </div>
          </div>

          {/* PHONE MOCKUP */}
          <div className="phone-mockup">
            <div className="phone-header">
              <div className="phone-avatar">🆘</div>
              <div>
                <div className="phone-name syne">RoadSoS</div>
                <div className="phone-status">● Online</div>
              </div>
            </div>

            <div className="chat-bubble user">accident happened near highway please help 😰</div>
            <div className="chat-time">10:31 AM ✓✓</div>

            <div className="chat-bubble bot">🚨 Stay calm! Please share your 📍 location so I can find emergency services near you immediately.\n\nTap 📎 → Location → Send Current Location</div>
            <div className="chat-time">10:31 AM</div>

            <div className="chat-bubble user">📍 Location shared</div>
            <div className="chat-time">10:32 AM ✓✓</div>

            <div className="chat-bubble bot">
              🏥 <strong>City Hospital</strong><br />
              📍 NH-48 Service Road · 1.2 km<br />
              ⭐ 4.3 · 🔗 Open in Maps<br /><br />
              👮 <strong>Highway Police Post</strong><br />
              📍 Toll Plaza · 0.8 km<br />
              🔗 Open in Maps
            </div>
            <div className="chat-time">10:32 AM</div>
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* FOOTER */}
      <footer>
        <p>
          <strong>RoadSoS</strong> — Built for the IIT Madras Road Safety Hackathon 2026<br />
          <span style={{ marginTop: "0.5rem", display: "block" }}>
            Powered by Claude AI · Google Places · Twilio WhatsApp API
          </span>
        </p>
      </footer>
    </>
  );
}
