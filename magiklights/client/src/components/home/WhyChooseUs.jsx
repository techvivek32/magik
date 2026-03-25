import React, { useEffect, useState, useRef } from 'react';
import Section from '../ui/Section';
import Container from '../ui/Container';

const stats = [
  { id: 1, value: 10000, suffix: '+', label: 'Happy Clients' },
  { id: 2, value: 500, suffix: '+', label: 'Cities Covered' },
  { id: 3, value: 50, suffix: '+', label: 'Product Range' },
  { id: 4, value: 15, suffix: '+', label: 'Years Experience' },
];

const features = [
  {
    id: 1,
    title: 'Premium Quality',
    image: '/images/k1.avif',
  },
  {
    id: 2,
    title: 'Energy Efficient',
    description: 'Save up to 80% on electricity bills with our advanced LED technology and maximum lumen output.',
    image: '/images/k2.jpg',
  },
  {
    id: 3,
    title: 'BIS & ISO Certified',
    image: '/images/k3.webp',
  },
  {
    id: 4,
    title: 'Easy Installation',
    image: '/images/k4.jpg',
  },
  {
    id: 5,
    title: 'Pan India Network',
    image: '/images/k5.jpg',
  },
  {
    id: 6,
    title: 'B2B Solutions',
    image: '/images/k6.jpg', // Using img2.jpg as placeholder for now
  },
];

const tags = [
  'MANUFACTURING',
  'MARKETING',
  'MONITORING',
  'CONSUMER SAFETY',
  'PRE-TESTED LUMEN',
  'BIS CERTIFIED'
];

const statIcons = [
  // Happy Clients - person with heart
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/>
    <path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
  </svg>,
  // Cities Covered - map pin
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
  </svg>,
  // Product Range - light bulb
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <line x1="9" y1="18" x2="15" y2="18"/><line x1="10" y1="22" x2="14" y2="22"/>
    <path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14"/>
  </svg>,
  // Years Experience - award/star
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/>
  </svg>,
];

const Counter = ({ value, suffix }) => {
  const [count, setCount] = useState(0);
  const counterRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          let start = 0;
          const duration = 2000;
          const increment = Math.ceil(value / (duration / 16));

          const timer = setInterval(() => {
            start += increment;
            if (start > value) {
              setCount(value);
              clearInterval(timer);
            } else {
              setCount(start);
            }
          }, 16);
        }
      },
      { threshold: 0.5 }
    );

    if (counterRef.current) {
      observer.observe(counterRef.current);
    }

    return () => observer.disconnect();
  }, [value]);

  return (
    <span
      ref={counterRef}
      className="text-4xl lg:text-5xl font-black text-secondary"
      style={{ textShadow: '0 0 32px rgba(222,62,130,0.45), 0 0 12px rgba(222,62,130,0.2)' }}
    >
      {count.toLocaleString()}{suffix}
    </span>
  );
};

const WhyChooseUs = () => {
  return (
    <Section className="bg-bg-alt py-12 lg:py-16 overflow-hidden">
      <Container>
        {/* Header */}
        <div className="flex flex-col gap-4 mb-16 max-w-3xl">
          <span className="text-secondary text-[10px] font-bold tracking-[0.4em] uppercase">Why Choose Us</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-primary tracking-tight leading-[1.1]">
            Why Choose Magik Lighting
          </h2>
          <p className="text-base text-text-secondary leading-relaxed font-light mt-4">
            LED lights are the latest choice for smart and sustainable functioning. Magik enhances 
            the power of LED lights that illuminates your world with smart solutions empowered by 
            innovative thinking.
          </p>
        </div>

        {/* Stats Section */}
        <div className="relative rounded-[28px] mb-16 overflow-hidden">
          {/* Deep navy gradient background */}
          <div className="absolute inset-0 bg-linear-to-br from-[#0c2540] via-primary to-[#071624]" />

          {/* Subtle dot-grid texture */}
          <div
            className="absolute inset-0 opacity-[0.06]"
            style={{
              backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)',
              backgroundSize: '32px 32px',
            }}
          />

          {/* Ambient glow orbs */}
          <div className="absolute -top-20 left-1/4 w-72 h-72 bg-secondary/25 rounded-full blur-[100px] pointer-events-none" />
          <div className="absolute -bottom-20 right-1/4 w-72 h-72 bg-accent-blue/15 rounded-full blur-[100px] pointer-events-none" />

          {/* Top highlight line */}
          <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-secondary/50 to-transparent" />

          {/* Stats row */}
          <div className="relative z-10 py-8 sm:py-12 grid grid-cols-2 lg:grid-cols-4">
            {stats.map((stat, index) => (
              <div
                key={stat.id}
                className={`flex flex-col items-center justify-center text-center px-4 sm:px-6 py-8 group border-white/8
                  ${(index === 0 || index === 2) ? 'border-r' : ''}
                  ${index < 2 ? 'border-b lg:border-b-0' : ''}
                  ${index === 1 ? 'lg:border-r' : ''}
                `}
              >
                {/* Icon badge */}
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-5 text-secondary/80 transition-all duration-300 group-hover:text-secondary group-hover:shadow-[0_0_24px_rgba(222,62,130,0.3)]"
                  style={{
                    background: 'rgba(222,62,130,0.08)',
                    border: '1px solid rgba(222,62,130,0.2)',
                  }}
                >
                  {statIcons[index]}
                </div>

                {/* Animated counter */}
                <Counter value={stat.value} suffix={stat.suffix} />

                {/* Label */}
                <span className="text-white/50 text-[11px] tracking-[0.18em] font-medium uppercase mt-3">
                  {stat.label}
                </span>

                {/* Expanding accent bar on hover */}
                <div className="mt-4 h-0.5 w-0 group-hover:w-12 rounded-full transition-all duration-500"
                  style={{ background: 'linear-gradient(90deg, #de3e82, #5da9dd)' }}
                />
              </div>
            ))}
          </div>

          {/* Bottom highlight line */}
          <div className="absolute bottom-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-accent-blue/30 to-transparent" />
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
            {features.map((feature) => (
                <div 
                    key={feature.id} 
                    className="relative rounded-2xl overflow-hidden h-64 group cursor-pointer"
                >
                    <img 
                        src={feature.image} 
                        alt={feature.title} 
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                    
                    <div className="absolute inset-0 p-8 flex flex-col justify-end">
                        <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
                        <div className="w-8 h-[2px] bg-secondary transition-all duration-300 group-hover:w-16" />
                        
                        {feature.description && (
                            <div className="h-0 overflow-hidden opacity-0 transition-all duration-500 group-hover:h-auto group-hover:opacity-100 group-hover:mt-4">
                                <p className="text-white/90 text-sm leading-relaxed">
                                    {feature.description}
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            ))}
        </div>

        {/* Tags Section */}
        <div className="flex flex-wrap justify-center items-center gap-4">
            {tags.map((tag, index) => (
                <div key={index} className="px-6 py-3 rounded-full border border-secondary/20 bg-transparent text-secondary text-[10px] tracking-[0.2em] font-bold uppercase transition-colors hover:bg-secondary/5">
                    {tag}
                </div>
            ))}
        </div>

      </Container>
    </Section>
  );
};

export default WhyChooseUs;
