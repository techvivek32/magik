import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import Section from '../ui/Section';
import Container from '../ui/Container';

/* ── animation helpers ────────────────────────────────────────────── */
const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 36 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.6, delay, ease: [0.25, 0.46, 0.45, 0.94] },
});

/* ── component ────────────────────────────────────────────────────── */
const InfoCalculators = () => {
  return (
    <section
      className="relative overflow-hidden py-20"
      style={{
        background:
          'linear-gradient(175deg, #07090f 0%, #0c1120 45%, #0a0d18 75%, #06080e 100%)',
      }}
    >
      {/* Ambient blobs */}
      <div
        className="absolute top-0 left-1/3 w-[600px] h-[400px] rounded-full pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse, rgba(20,64,102,0.3) 0%, transparent 70%)',
          filter: 'blur(80px)',
          transform: 'translateY(-50%)',
        }}
      />
      <div
        className="absolute bottom-0 right-1/4 w-[500px] h-[350px] rounded-full pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse, rgba(222,62,130,0.12) 0%, transparent 70%)',
          filter: 'blur(80px)',
          transform: 'translateY(40%)',
        }}
      />

      <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-14">

        {/* ── Row 1: Dual CTA strip ───────────────────────────────── */}
        <motion.div
          {...fadeUp(0)}
          className="flex flex-col lg:flex-row rounded-3xl overflow-hidden"
          style={{
            boxShadow: '0 24px 80px rgba(0,0,0,0.55)',
            border: '1px solid rgba(255,255,255,0.07)',
          }}
        >
          {/* Left: Store Locator */}
          <div className="flex-1 relative group overflow-hidden flex items-center">
            <img
              src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80&w=1200"
              alt="Map"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-primary/80 group-hover:bg-primary/75 transition-colors duration-500" />

            <div className="relative p-6 sm:p-10 lg:p-14 flex flex-col gap-6 text-white z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[10px] font-bold tracking-[0.3em] uppercase w-fit"
                style={{ background: 'rgba(222,62,130,0.2)', border: '1px solid rgba(222,62,130,0.3)', color: '#de3e82' }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse" />
                Find a Store
              </div>
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight">
                Store Near You
              </h3>
              <p className="text-white/70 font-light max-w-xs leading-relaxed text-sm">
                Explore our extensive network of retailers and find a Magik store nearby your location.
              </p>
              <div className="mt-2">
                <button
                  className="group/btn inline-flex items-center gap-3 px-7 py-3 rounded-full border-2 border-white/20 text-white font-semibold text-sm uppercase tracking-widest transition-all duration-300 hover:bg-white hover:text-primary hover:border-white"
                >
                  Find Store
                  <svg className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          {/* Right: Newsletter */}
          <div className="flex-1 relative overflow-hidden py-10 px-6 sm:py-16 sm:px-10 lg:px-14 flex items-center group">
            <video
              autoPlay loop muted playsInline
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-110"
            >
              <source src="/videos/v6.mp4" type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-black/50 group-hover:bg-black/40 transition-opacity duration-700" />

            <div className="relative flex flex-col gap-7 w-full z-10">
              <div className="flex flex-col gap-2 text-white">
                <span className="text-white/50 text-[10px] font-black tracking-[0.4em] uppercase">Subscribe</span>
                <h3 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tighter leading-none">
                  Lighting{' '}
                  <span className="text-secondary">Updates</span>
                </h3>
                <p className="text-white/70 font-light max-w-sm leading-relaxed mt-3 text-sm">
                  Keep up-to-date with the latest trends, design inspiration, and technological innovations in lighting.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  placeholder="Enter Your Email"
                  className="flex-grow rounded-xl px-5 py-4 text-white text-sm focus:outline-none focus:ring-2 focus:ring-secondary/50 placeholder:text-white/40"
                  style={{
                    background: 'rgba(255,255,255,0.08)',
                    backdropFilter: 'blur(12px)',
                    border: '1px solid rgba(255,255,255,0.15)',
                  }}
                />
                <button className="bg-secondary text-white font-black px-8 py-4 rounded-xl uppercase tracking-[0.2em] text-xs shadow-2xl hover:bg-white hover:text-primary transition-all duration-300 transform hover:-translate-y-0.5 whitespace-nowrap">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* ── Row 2: Utility cards ─────────────────────────────────── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

          {/* Card 1: Calculator */}
          <motion.div
            {...fadeUp(0.1)}
            whileHover={{ y: -8, scale: 1.02, transition: { duration: 0.25 } }}
            className="group relative flex flex-col gap-7 p-6 sm:p-9 rounded-3xl overflow-hidden cursor-pointer"
            style={{
              background: 'rgba(255,255,255,0.04)',
              backdropFilter: 'blur(16px)',
              WebkitBackdropFilter: 'blur(16px)',
              border: '1px solid rgba(255,255,255,0.09)',
              boxShadow: '0 8px 40px rgba(0,0,0,0.35)',
            }}
          >
            {/* Hover glow */}
            <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-400 pointer-events-none"
              style={{ boxShadow: '0 0 40px 6px rgba(93,169,221,0.15), inset 0 1px 0 rgba(93,169,221,0.1)' }}
            />
            {/* Top accent line */}
            <div className="absolute top-0 left-8 right-8 h-px"
              style={{ background: 'linear-gradient(90deg, transparent, rgba(93,169,221,0.5), transparent)' }}
            />

            {/* Icon */}
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-500 group-hover:scale-110"
              style={{
                background: 'linear-gradient(135deg, rgba(93,169,221,0.2), rgba(93,169,221,0.05))',
                border: '1px solid rgba(93,169,221,0.25)',
                boxShadow: '0 0 20px rgba(93,169,221,0.15)',
              }}
            >
              <svg className="w-7 h-7" fill="none" stroke="#5da9dd" viewBox="0 0 24 24" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 15.75V18m-3-9.375h.008v.008H12.75V8.625zM12.75 11.25h.008v.008H12.75V11.25zM12.75 13.875h.008v.008H12.75V13.875zM15.75 8.625h.008v.008H15.75V8.625zM15.75 11.25h.008v.008H15.75V11.25zM15.75 13.875h.008v.008H15.75V13.875zM9.75 8.625h.008v.008H9.75V8.625zM9.75 11.25h.008v.008H9.75V11.25zM9.75 13.875h.008v.008H9.75V13.875zM8.25 21h7.5a2.25 2.25 0 002.25-2.25V5.25A2.25 2.25 0 0015.75 3h-7.5a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 008.25 21z" />
              </svg>
            </div>

            {/* Content */}
            <div className="flex flex-col gap-3">
              <span className="text-[10px] font-black tracking-[0.35em] uppercase" style={{ color: '#5da9dd' }}>
                Calculator
              </span>
              <h4 className="text-2xl font-bold text-white tracking-tight">Save the Magik</h4>
              <p className="text-sm text-white/55 leading-relaxed font-light">
                Analysis based on the everyday usage of your light sources.
              </p>
            </div>

            {/* CTA */}
            <div className="mt-auto">
              <a href="#" className="group/cta inline-flex items-center gap-3 text-[11px] font-black uppercase tracking-[0.25em] transition-colors duration-300"
                style={{ color: 'rgba(93,169,221,0.7)' }}
                onMouseEnter={e => e.currentTarget.style.color = '#5da9dd'}
                onMouseLeave={e => e.currentTarget.style.color = 'rgba(93,169,221,0.7)'}
              >
                <span>Calculate Your Saving</span>
                <span className="inline-block w-6 h-px bg-current transition-all duration-500 group-hover/cta:w-10" />
                <svg className="w-3.5 h-3.5 transition-transform duration-300 group-hover/cta:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path d="M9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} />
                </svg>
              </a>
            </div>
          </motion.div>

          {/* Card 2: Magik Gyan */}
          <motion.div
            {...fadeUp(0.2)}
            whileHover={{ y: -8, scale: 1.02, transition: { duration: 0.25 } }}
            className="group relative flex flex-col gap-7 p-6 sm:p-9 rounded-3xl overflow-hidden cursor-pointer"
            style={{
              background: 'rgba(255,255,255,0.04)',
              backdropFilter: 'blur(16px)',
              WebkitBackdropFilter: 'blur(16px)',
              border: '1px solid rgba(255,255,255,0.09)',
              boxShadow: '0 8px 40px rgba(0,0,0,0.35)',
            }}
          >
            <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-400 pointer-events-none"
              style={{ boxShadow: '0 0 40px 6px rgba(222,62,130,0.12), inset 0 1px 0 rgba(222,62,130,0.08)' }}
            />
            <div className="absolute top-0 left-8 right-8 h-px"
              style={{ background: 'linear-gradient(90deg, transparent, rgba(222,62,130,0.45), transparent)' }}
            />

            {/* Icon */}
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-500 group-hover:scale-110"
              style={{
                background: 'linear-gradient(135deg, rgba(222,62,130,0.2), rgba(222,62,130,0.05))',
                border: '1px solid rgba(222,62,130,0.25)',
                boxShadow: '0 0 20px rgba(222,62,130,0.15)',
              }}
            >
              <svg className="w-7 h-7" fill="none" stroke="#de3e82" viewBox="0 0 24 24" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-3m0 0a2.25 2.25 0 100-4.5 2.25 2.25 0 000 4.5zm0-11.25V3m0 18v-3m8.25-8.25h3m-19.5 0h3m14.85-6.364l2.122-2.122m-19.092 19.092l2.122-2.122M6.364 6.364l-2.122-2.122m19.092 19.092l-2.122-2.122" />
              </svg>
            </div>

            {/* Content */}
            <div className="flex flex-col gap-3">
              <span className="text-[10px] font-black tracking-[0.35em] uppercase" style={{ color: '#de3e82' }}>
                Facts
              </span>
              <h4 className="text-2xl font-bold text-white tracking-tight">Magik Gyan</h4>

              {/* Quote block */}
              <div
                className="relative p-5 rounded-2xl mt-1"
                style={{
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.07)',
                }}
              >
                <span
                  className="absolute -top-3 left-4 text-5xl leading-none font-serif select-none"
                  style={{ color: 'rgba(222,62,130,0.35)' }}
                >
                  "
                </span>
                <p className="text-sm text-white/60 leading-relaxed font-light italic pt-2">
                  Use warm light (3000 CCT) in your balcony to give a warm touch.
                </p>
              </div>
            </div>

            {/* Nav buttons */}
            <div className="mt-auto flex items-center gap-3">
              <button
                className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
                style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.5)' }}
                onMouseEnter={e => { e.currentTarget.style.background = 'rgba(222,62,130,0.2)'; e.currentTarget.style.color = '#de3e82'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.06)'; e.currentTarget.style.color = 'rgba(255,255,255,0.5)'; }}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M15 19l-7-7 7-7" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} /></svg>
              </button>
              <button
                className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
                style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.5)' }}
                onMouseEnter={e => { e.currentTarget.style.background = 'rgba(222,62,130,0.2)'; e.currentTarget.style.color = '#de3e82'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.06)'; e.currentTarget.style.color = 'rgba(255,255,255,0.5)'; }}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} /></svg>
              </button>
            </div>
          </motion.div>

          {/* Card 3: In Focus */}
          <motion.div
            {...fadeUp(0.3)}
            whileHover={{ y: -8, scale: 1.02, transition: { duration: 0.25 } }}
            className="group relative flex flex-col gap-7 p-6 sm:p-9 rounded-3xl overflow-hidden cursor-pointer"
            style={{
              background: 'rgba(255,255,255,0.04)',
              backdropFilter: 'blur(16px)',
              WebkitBackdropFilter: 'blur(16px)',
              border: '1px solid rgba(255,255,255,0.09)',
              boxShadow: '0 8px 40px rgba(0,0,0,0.35)',
            }}
          >
            <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-400 pointer-events-none"
              style={{ boxShadow: '0 0 40px 6px rgba(0,178,107,0.12), inset 0 1px 0 rgba(0,178,107,0.08)' }}
            />
            <div className="absolute top-0 left-8 right-8 h-px"
              style={{ background: 'linear-gradient(90deg, transparent, rgba(0,178,107,0.4), transparent)' }}
            />

            {/* Icon */}
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-500 group-hover:scale-110"
              style={{
                background: 'linear-gradient(135deg, rgba(0,178,107,0.2), rgba(0,178,107,0.05))',
                border: '1px solid rgba(0,178,107,0.25)',
                boxShadow: '0 0 20px rgba(0,178,107,0.15)',
              }}
            >
              <svg className="w-7 h-7" fill="none" stroke="#00b26b" viewBox="0 0 24 24" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0" />
              </svg>
            </div>

            {/* Content */}
            <div className="flex flex-col gap-3">
              <span className="text-[10px] font-black tracking-[0.35em] uppercase" style={{ color: '#00b26b' }}>
                News and Events
              </span>
              <h4 className="text-2xl font-bold text-white tracking-tight">In Focus</h4>
              <p className="text-sm text-white/55 leading-relaxed font-light">
                At Magik, we light up billions of lives which connects us to our happy consumers by various means.
              </p>
            </div>

            {/* CTA */}
            <div className="mt-auto">
              <a href="#" className="group/cta inline-flex items-center gap-3 text-[11px] font-black uppercase tracking-[0.25em] transition-colors duration-300"
                style={{ color: 'rgba(0,178,107,0.7)' }}
                onMouseEnter={e => e.currentTarget.style.color = '#00b26b'}
                onMouseLeave={e => e.currentTarget.style.color = 'rgba(0,178,107,0.7)'}
              >
                <span>Explore More</span>
                <span className="inline-block w-6 h-px bg-current transition-all duration-500 group-hover/cta:w-10" />
                <svg className="w-3.5 h-3.5 transition-transform duration-300 group-hover/cta:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path d="M9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} />
                </svg>
              </a>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default InfoCalculators;
