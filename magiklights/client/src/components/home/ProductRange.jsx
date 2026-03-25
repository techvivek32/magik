import React from 'react';
import Section from '../ui/Section';
import Container from '../ui/Container';

const products = [
  {
    id: 1,
    name: 'AMAZE',
    tags: ['Retail Solutions', 'Hospitality Solutions'],
    desc: 'Amaze track light is one of the effective form of ambient, task & accent lighting. It has a modern look with high energy saving.',
    image: '/images/r1.jpg'
  },
  {
    id: 2,
    name: 'VISTA',
    tags: ['Home Solutions', 'Retail Solutions', 'Hospitality Solutions'],
    desc: 'Vista LED Spot Zoom light offer high intensity focused lighting with enhanced lux level',
    image: '/images/r2.jpg'
  },
  {
    id: 3,
    name: 'NOVUS',
    tags: ['Home Solutions', 'Retail Solutions', 'Office Solutions', 'Hospitality Solutions'],
    desc: 'Novus LED comes with a round adjustable design, providing bright illumination',
    image: '/images/r3.jpg'
  }
];

const ProductRange = () => {
  return (
    <Section
      className="relative py-20 lg:py-28 overflow-hidden"
      style={{ background: 'linear-gradient(160deg, #f8fafc 0%, #f1f5f9 50%, #e8f0f7 100%)' }}
    >
      {/* Subtle ambient blobs */}
      <div className="absolute top-0 left-1/4 w-125 h-125 rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(93,169,221,0.12) 0%, transparent 65%)',
          filter: 'blur(80px)',
          transform: 'translateY(-30%)',
        }}
      />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(192,132,252,0.08) 0%, transparent 65%)',
          filter: 'blur(60px)',
          transform: 'translateY(30%)',
        }}
      />

      <Container className="relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20">
          <div className="flex flex-col gap-3">
            <div className="inline-flex items-center gap-3">
              <span className="w-6 h-px bg-secondary" />
              <span className="text-secondary text-[11px] font-bold tracking-[0.35em] uppercase">New Range</span>
            </div>
            <h2 className="text-5xl lg:text-6xl font-extrabold leading-none tracking-tight" style={{ color: '#0f172a' }}>
              Latest
              <span
                className="block text-transparent bg-clip-text"
                style={{ backgroundImage: 'linear-gradient(90deg, #5da9dd, #c084fc, #5da9dd)' }}
              >
                Collection
              </span>
            </h2>
            <p className="text-base font-light max-w-xl mt-1 leading-relaxed" style={{ color: 'rgba(15,23,42,0.55)' }}>
              Always reinventing our lighting solutions. Check out the latest additions to our Magikal LED family.
            </p>
          </div>
          <a
            href="#"
            className="group self-start md:self-auto inline-flex items-center gap-3 px-7 py-3 rounded-full text-sm font-semibold tracking-[0.2em] uppercase transition-all duration-300 shrink-0"
            style={{
              border: '1px solid rgba(93,169,221,0.4)',
              color: 'rgba(15,23,42,0.65)',
              background: 'rgba(93,169,221,0.08)',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.background = 'rgba(20,64,102,0.85)';
              e.currentTarget.style.borderColor = 'rgba(93,169,221,0.6)';
              e.currentTarget.style.color = '#ffffff';
              e.currentTarget.style.boxShadow = '0 8px 24px rgba(93,169,221,0.25)';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background = 'rgba(93,169,221,0.08)';
              e.currentTarget.style.borderColor = 'rgba(93,169,221,0.4)';
              e.currentTarget.style.color = 'rgba(15,23,42,0.65)';
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            View All Products
            <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 xl:gap-8">
          {products.map((product) => (
            <div
              key={product.id}
              className="group relative flex flex-col rounded-[28px] overflow-hidden cursor-pointer transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] hover:-translate-y-2"
              style={{
                background: '#ffffff',
                border: '1px solid rgba(15,23,42,0.08)',
                boxShadow: '0 4px 24px rgba(15,23,42,0.07), 0 1px 4px rgba(15,23,42,0.04)',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = 'rgba(93,169,221,0.35)';
                e.currentTarget.style.boxShadow = '0 20px 50px rgba(15,23,42,0.12), 0 0 0 1px rgba(93,169,221,0.2)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = 'rgba(15,23,42,0.08)';
                e.currentTarget.style.boxShadow = '0 4px 24px rgba(15,23,42,0.07), 0 1px 4px rgba(15,23,42,0.04)';
              }}
            >
              {/* Glint sweep on hover */}
              <div className="absolute top-0 -left-full w-1/2 h-full skew-x-[-20deg] transition-all duration-1200 group-hover:left-[150%] pointer-events-none z-20"
                style={{ background: 'linear-gradient(to right, transparent, rgba(255,255,255,0.4), transparent)' }}
              />

              {/* Image area */}
              <div className="relative overflow-hidden"
                style={{ background: 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)' }}
              >
                {/* Radial product glow */}
                <div className="absolute inset-0 pointer-events-none"
                  style={{ background: 'radial-gradient(circle at 50% 60%, rgba(93,169,221,0.12) 0%, transparent 65%)' }}
                />
                <div className="relative flex items-center justify-center p-8 h-64">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-auto max-w-full object-contain transition-transform duration-700 group-hover:scale-105"
                    style={{ filter: 'drop-shadow(0 12px 24px rgba(15,23,42,0.15))' }}
                  />
                  {/* Ground shadow */}
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-2/5 h-3 blur-xl rounded-full"
                    style={{ background: 'rgba(93,169,221,0.2)' }}
                  />
                </div>
                {/* Bottom fade */}
                <div className="absolute bottom-0 left-0 right-0 h-8 pointer-events-none"
                  style={{ background: 'linear-gradient(to bottom, transparent, rgba(255,255,255,0.6))' }}
                />
              </div>

              {/* Content */}
              <div className="flex flex-col flex-1 p-7 gap-4">
                {/* Tags */}
                <div className="flex flex-wrap gap-1.5">
                  {product.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="text-[9px] font-bold uppercase tracking-[0.2em] px-2.5 py-1 rounded-full"
                      style={{
                        color: '#2b7cb8',
                        background: 'rgba(93,169,221,0.1)',
                        border: '1px solid rgba(93,169,221,0.25)',
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Name */}
                <div>
                  <h3 className="text-3xl font-extrabold tracking-tight leading-none" style={{ color: '#0f172a' }}>
                    {product.name}
                  </h3>
                  <div className="mt-2 w-8 h-0.5 rounded-full transition-all duration-500 group-hover:w-16"
                    style={{ background: 'linear-gradient(90deg, #5da9dd, transparent)' }}
                  />
                </div>

                {/* Description */}
                <p className="text-sm leading-relaxed line-clamp-2" style={{ color: 'rgba(15,23,42,0.5)' }}>
                  {product.desc}
                </p>

                {/* CTA */}
                <div className="mt-auto pt-3 flex items-center justify-between border-t"
                  style={{ borderColor: 'rgba(15,23,42,0.07)' }}
                >
                  <a
                    href="#"
                    className="group/link inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.3em] transition-all duration-300"
                    style={{ color: 'rgba(15,23,42,0.45)' }}
                    onMouseEnter={e => { e.currentTarget.style.color = '#2b7cb8'; }}
                    onMouseLeave={e => { e.currentTarget.style.color = 'rgba(15,23,42,0.45)'; }}
                  >
                    Explore
                    <div
                      className="w-7 h-7 rounded-full flex items-center justify-center transition-all duration-300 group-hover/link:scale-110"
                      style={{
                        background: 'rgba(93,169,221,0.12)',
                        border: '1px solid rgba(93,169,221,0.3)',
                      }}
                    >
                      <svg className="w-3 h-3 text-[#5da9dd]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </div>
                  </a>

                  {/* Series badge */}
                  <span className="text-[9px] font-bold uppercase tracking-[0.25em]"
                    style={{ color: 'rgba(15,23,42,0.25)' }}
                  >
                    LED Series
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
};

export default ProductRange;
