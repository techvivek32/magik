import React, { useState, useEffect, useCallback } from 'react';
import Container from '../ui/Container';

const slides = [
  { id: 1, image: '/images/c1.png' },
  { id: 2, image: '/images/c21.png' },
  { id: 3, image: '/images/c31.png' },
  { id: 4, image: '/images/c4.png' },
  { id: 5, image: '/images/c5.png' },
  { id: 6, image: '/images/c6.png' },
  { id: 7, image: '/images/c7.png' }
];

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const nextSlide = useCallback(() => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentSlide((prev) => (prev + 1) % slides.length);
    setTimeout(() => setIsTransitioning(false), 800);
  }, [isTransitioning]);

  const prevSlide = useCallback(() => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    setTimeout(() => setIsTransitioning(false), 800);
  }, [isTransitioning]);

  useEffect(() => {
    const timer = setInterval(nextSlide, 7000);
    return () => clearInterval(timer);
  }, [nextSlide]);

  return (
    <section className="relative w-full h-105 sm:h-145 lg:h-232.5 pt-20 overflow-hidden bg-primary">
      {/* Background Images Layer */}
      {slides.map((slide, index) => (
        <div 
          key={slide.id}
          className={`absolute top-20 inset-x-0 bottom-0 transition-opacity duration-1000 ease-in-out ${
            index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
          }`}
        >
          {/* background image */}
          <div 
            className="absolute inset-0 bg-cover bg-center lg:bg-top no-repeat transition-transform duration-1000"
            style={{ backgroundImage: `url(${slide.image})` }}
          />
          {/* Subtle uniform overlay */}
          <div className="absolute inset-0 bg-black/10" />
        </div>
      ))}

      {/* Cinematic Navigation Arrows */}
      <div className="absolute inset-y-0 w-full px-4 lg:px-10 flex items-center justify-between z-30 pointer-events-none">
        <button 
          onClick={prevSlide}
          className="w-14 h-14 rounded-full border border-white/10 bg-black/5 hover:bg-black/20 backdrop-blur-xl flex items-center justify-center text-white transition-all pointer-events-auto group shadow-lg"
        >
          <span className="text-3xl font-light transform transition-transform group-hover:-translate-x-1">‹</span>
        </button>
        <button 
          onClick={nextSlide}
          className="w-14 h-14 rounded-full border border-white/10 bg-black/5 hover:bg-black/20 backdrop-blur-xl flex items-center justify-center text-white transition-all pointer-events-auto group shadow-lg"
        >
          <span className="text-3xl font-light transform transition-transform group-hover:translate-x-1">›</span>
        </button>
      </div>

      {/* Premium Dot Navigation */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-40 flex flex-col items-center gap-3">
        {/* Slide counter */}
        <div className="flex items-center gap-2 pointer-events-none"
          style={{ opacity: 0.6 }}
        >
          <span className="text-[11px] font-bold text-white tracking-[0.25em]">
            {String(currentSlide + 1).padStart(2, '0')}
          </span>
          <span className="w-8 h-px bg-white/40" />
          <span className="text-[11px] font-bold text-white/40 tracking-[0.25em]">
            {String(slides.length).padStart(2, '0')}
          </span>
        </div>

        {/* Dots row */}
        <div
          className="flex items-center gap-2 px-4 py-2.5 rounded-full pointer-events-auto"
          style={{
            background: 'rgba(0,0,0,0.3)',
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
            border: '1px solid rgba(255,255,255,0.1)',
            boxShadow: '0 4px 24px rgba(0,0,0,0.4)',
          }}
        >
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => !isTransitioning && setCurrentSlide(index)}
              className="relative flex items-center justify-center transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group"
              style={{
                width: index === currentSlide ? 40 : 8,
                height: 8,
                borderRadius: 9999,
                overflow: 'hidden',
                background: index === currentSlide
                  ? 'rgba(255,255,255,0.15)'
                  : 'rgba(255,255,255,0.25)',
                boxShadow: index === currentSlide
                  ? '0 0 12px rgba(222,62,130,0.5)'
                  : 'none',
                flexShrink: 0,
              }}
              aria-label={`Go to slide ${index + 1}`}
            >
              {index === currentSlide ? (
                /* Animated progress fill */
                <div
                  key={currentSlide}
                  className="absolute inset-0 rounded-full origin-left"
                  style={{
                    background: 'linear-gradient(90deg, #de3e82, #c084fc)',
                    boxShadow: '0 0 8px rgba(222,62,130,0.8)',
                    animation: 'dot-fill 7s linear forwards',
                  }}
                />
              ) : (
                /* Inactive: subtle hover enlarge */
                <div
                  className="w-full h-full rounded-full transition-all duration-300 group-hover:bg-white/60"
                  style={{ background: 'rgba(255,255,255,0.35)' }}
                />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Keyframe for progress fill */}
      <style>{`
        @keyframes dot-fill {
          from { transform: scaleX(0); }
          to   { transform: scaleX(1); }
        }
      `}</style>

      {/* Bottom Glow Gradient */}
      <div className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-t from-black/40 to-transparent pointer-events-none z-10" />
    </section>
  );
};

export default Hero;
