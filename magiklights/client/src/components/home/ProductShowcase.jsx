import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';

const categories = [
  { id: 'new', label: 'NEW' },
  { id: 'indoor', label: 'INDOOR' },
  { id: 'outdoor', label: 'OUTDOOR' },
  { id: 'tunable', label: 'TUNABLE LED' },
  { id: 'industry', label: 'INDUSTRY' },
];

const products = {
  new: [
    { id: 1, name: 'Accord Series', image: '/images/n1.jpg' },
    { id: 2, name: 'Spotlight Pro', image: '/images/n2.jpg' },
    { id: 3, name: 'Mini40 Surface', image: '/images/n3.jpg' },
    { id: 4, name: 'MiniSS IPS4 Fixed', image: '/images/n4.jpg' },
    { id: 5, name: 'Mini3S Bracket', image: '/images/n5.avif' },
    { id: 6, name: 'Mini20 Slender', image: '/images/n6.jpg' },
  ],
  indoor: [
    { id: 1, name: 'Luna Pendant', image: '/images/in1.jpg' },
    { id: 2, name: 'Aura Ceiling', image: '/images/in2.webp' },
    { id: 3, name: 'Vega Panel', image: '/images/in3.jpg' },
    { id: 4, name: 'Orbit Downlight', image: '/images/in4.webp' },
    { id: 5, name: 'Prisma Track', image: '/images/in5.jpg' },
    { id: 6, name: 'Stellar Recessed', image: '/images/in6.jpg' },
  ],
  outdoor: [
    { id: 1, name: 'Titan Flood', image: '/images/o1.jpg' },
    { id: 2, name: 'Storm Post Light', image: '/images/o2.jpg' },
    { id: 3, name: 'Zenith Wall Mount', image: '/images/o3.jpg' },
    { id: 4, name: 'Eclipse Bollard', image: '/images/o4.webp' },
    { id: 5, name: 'Meteor Spike', image: '/images/o5.webp' },
    { id: 6, name: 'Comet Street', image: '/images/o6.webp' },
  ],
  tunable: [
    { id: 1, name: 'Synca 40W', image: '/images/t1.webp' },
    { id: 2, name: 'Tunable Strip Pro', image: '/images/t2.avif' },
    { id: 3, name: 'ChromaPro Panel', image: '/images/t3.webp' },
    { id: 4, name: 'DimSync Downlight', image: '/images/t4.webp' },
    { id: 5, name: 'ThermoLED Track', image: '/images/t5.jpg' },
    { id: 6, name: 'Synca Pendant', image: '/images/t6.jpeg' },
  ],
  industry: [
    { id: 1, name: 'Power Bay', image: '/images/inds1.jpg' },
    { id: 2, name: 'Industrial Highbay', image: '/images/inds2.jpg' },
    { id: 3, name: 'Forge Linear', image: '/images/inds3.webp' },
    { id: 4, name: 'Atlas Lowbay', image: '/images/inds4.webp' },
    { id: 5, name: 'Titan UFO', image: '/images/inds5.webp' },
    { id: 6, name: 'Warehouse Pro', image: '/images/inds6.jpg' },
  ],
};

const cardVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.08,
      duration: 0.45,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  }),
  exit: { opacity: 0, y: -16, transition: { duration: 0.2 } },
};

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
  exit: { transition: { staggerChildren: 0.04, staggerDirection: -1 } },
};

function ProductCard({ product, index }) {
  return (
    <motion.div
      custom={index}
      variants={cardVariants}
      whileHover={{
        y: -8,
        scale: 1.03,
        transition: { duration: 0.25, ease: 'easeOut' },
      }}
      className="group relative flex-shrink-0 w-48 sm:w-52 cursor-pointer"
      style={{ willChange: 'transform' }}
    >
      {/* Glow ring on hover */}
      <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{
          boxShadow: '0 0 28px 4px rgba(218, 165, 32, 0.25), 0 0 60px 8px rgba(255,255,255,0.06)',
        }}
      />

      {/* Card */}
      <div
        className="relative overflow-hidden rounded-2xl border transition-all duration-300"
        style={{
          background: '#ffffff',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          borderColor: 'rgba(15,23,42,0.08)',
          boxShadow: '0 4px 20px rgba(15,23,42,0.1)',
        }}
      >
        {/* Image container */}
        <div className="relative overflow-hidden h-44 sm:h-48"
          style={{ background: 'rgba(15,23,42,0.04)' }}
        >
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            loading="lazy"
          />
          {/* Subtle gradient overlay */}
          <div className="absolute inset-0"
            style={{
              background: 'linear-gradient(to bottom, transparent 55%, rgba(0,0,0,0.55) 100%)',
            }}
          />
        </div>

        {/* Name */}
        <div className="px-3.5 py-3">
          <p className="text-xs font-semibold tracking-widest uppercase transition-colors duration-200 leading-snug" style={{ color: 'rgba(15,23,42,0.75)' }}>
            {product.name}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export default function ProductShowcase() {
  const [activeCategory, setActiveCategory] = useState('new');
  const sectionRef = useRef(null);
  const scrollRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' });

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 240, behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      className="relative py-20 overflow-hidden"
      style={{
        background: 'linear-gradient(160deg, #f8fafc 0%, #f1f5f9 40%, #e8f0f7 70%, #f8fafc 100%)',
      }}
    >
      {/* Ambient glow blobs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(93,169,221,0.15) 0%, transparent 70%)',
          filter: 'blur(60px)',
          transform: 'translateY(-50%)',
        }}
      />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(20,64,102,0.08) 0%, transparent 70%)',
          filter: 'blur(50px)',
          transform: 'translateY(40%)',
        }}
      />

      <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="mb-6 sm:mb-10"
        >
          <p className="text-xs font-semibold tracking-[0.3em] uppercase mb-3"
            style={{ color: '#5da9dd' }}
          >
            Browse Collection
          </p>
          <h2
            className="text-4xl sm:text-5xl font-bold tracking-tight"
            style={{ color: '#0f172a', fontFamily: 'var(--font-satoshi, sans-serif)' }}
          >
            Our Products
          </h2>
          <div className="mt-3 w-12 h-0.5 rounded-full"
            style={{ background: 'linear-gradient(90deg, #5da9dd, transparent)' }}
          />
        </motion.div>

        {/* Category tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, delay: 0.15, ease: 'easeOut' }}
          className="flex items-center gap-1 sm:gap-2 mb-10 overflow-x-auto pb-1 scrollbar-hide"
        >
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className="relative flex-shrink-0 px-4 sm:px-5 py-2 text-xs sm:text-sm font-semibold tracking-widest uppercase rounded-full transition-all duration-300 outline-none"
              style={{
                color: activeCategory === cat.id ? '#ffffff' : 'rgba(15,23,42,0.55)',
                background:
                  activeCategory === cat.id
                    ? 'linear-gradient(135deg, rgba(20,64,102,0.9), rgba(93,169,221,0.5))'
                    : 'rgba(15,23,42,0.06)',
                border: `1px solid ${activeCategory === cat.id ? 'rgba(93,169,221,0.5)' : 'rgba(15,23,42,0.12)'}`,
                boxShadow:
                  activeCategory === cat.id
                    ? '0 0 16px rgba(93,169,221,0.25), inset 0 1px 0 rgba(255,255,255,0.15)'
                    : 'none',
              }}
            >
              {cat.label}
              {activeCategory === cat.id && (
                <motion.span
                  layoutId="tab-indicator"
                  className="absolute inset-0 rounded-full"
                  style={{
                    background: 'rgba(93,169,221,0.08)',
                    border: '1px solid rgba(93,169,221,0.3)',
                  }}
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
            </button>
          ))}
        </motion.div>

        {/* Cards row */}
        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              ref={scrollRef}
              className="flex gap-4 overflow-x-auto pb-4 scroll-smooth"
              style={{
                scrollbarWidth: 'none',
                msOverflowStyle: 'none',
              }}
            >
              {products[activeCategory].map((product, index) => (
                <ProductCard key={product.id} product={product} index={index} />
              ))}

              {/* Scroll fade-out edge */}
              <div className="flex-shrink-0 w-2" />
            </motion.div>
          </AnimatePresence>

          {/* Right fade + scroll arrow */}
          <div
            className="absolute right-0 top-0 h-full w-24 pointer-events-none"
            style={{
              background: 'linear-gradient(to left, #f8fafc 0%, transparent 100%)',
            }}
          />
          <button
            onClick={scrollRight}
            className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center justify-center w-9 h-9 rounded-full transition-all duration-200 z-10 pointer-events-auto"
            style={{
              background: 'rgba(15,23,42,0.08)',
              border: '1px solid rgba(15,23,42,0.15)',
              backdropFilter: 'blur(8px)',
              boxShadow: '0 2px 12px rgba(15,23,42,0.15)',
            }}
            aria-label="Scroll products right"
          >
            <svg
              className="w-4 h-4 text-slate-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.7 }}
          className="mt-10 flex justify-center"
        >
          <a
            href="#"
            className="group inline-flex items-center gap-2 px-7 py-3 rounded-full text-sm font-semibold tracking-wider uppercase transition-all duration-300"
            style={{
              background: 'rgba(15,23,42,0.06)',
              border: '1px solid rgba(15,23,42,0.15)',
              color: 'rgba(15,23,42,0.7)',
              backdropFilter: 'blur(8px)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'rgba(20,64,102,0.6)';
              e.currentTarget.style.borderColor = 'rgba(93,169,221,0.4)';
              e.currentTarget.style.color = '#ffffff';
              e.currentTarget.style.boxShadow = '0 0 20px rgba(93,169,221,0.2)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'rgba(15,23,42,0.06)';
              e.currentTarget.style.borderColor = 'rgba(15,23,42,0.15)';
              e.currentTarget.style.color = 'rgba(15,23,42,0.7)';
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            View All Products
            <svg
              className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </motion.div>

      </div>
    </section>
  );
}
