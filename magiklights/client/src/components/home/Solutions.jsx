import React from 'react';
import Section from '../ui/Section';
import Container from '../ui/Container';

const solutions = [
  { 
    id: 1, 
    title: 'Home Solutions', 
    desc: 'Elegant lighting for modern living spaces.',
    image: '/images/img3.jpg',
    gridClass: 'lg:col-span-1 lg:row-span-1',
    shadow: 'shadow-md group-hover:shadow-xl'
  },
  { 
    id: 2, 
    title: 'Office Solutions', 
    desc: 'Intelligent lighting for productive workplaces. Engineered for focus, comfort, and human-centric performance.',
    video: '/videos/v3.mp4',
    gridClass: 'lg:col-span-2 lg:row-span-2',
    isHero: true,
    shadow: 'shadow-xl group-hover:shadow-2xl'
  },
  { 
    id: 4, 
    title: 'Retail Solutions', 
    desc: 'Dynamic designs to enhance the shopping experience.',
    image: '/images/img1.jpg',
    gridClass: 'lg:col-span-1 lg:row-span-1',
    shadow: 'shadow-md group-hover:shadow-xl'
  },
  { 
    id: 3, 
    title: 'Industry Solutions', 
    desc: 'High-performance lighting for industrial excellence. Robust, efficient, and reliable for demanding environments.',
    image: '/images/img2.jpg',
    gridClass: 'lg:col-span-2 lg:row-span-1',
    isFeatured: true,
    shadow: 'shadow-lg group-hover:shadow-2xl'
  },
  { 
    id: 5, 
    title: 'Hospitality Solutions', 
    desc: 'Welcoming illumination for high-end hotels and restaurants.',
    video: '/videos/v1.mp4',
    gridClass: 'lg:col-span-1 lg:row-span-1',
    shadow: 'shadow-md group-hover:shadow-xl'
  },
  { 
    id: 6, 
    title: 'Outdoor Solutions', 
    desc: 'Architectural lighting for stunning outdoor environments.',
    video: '/videos/v4.mp4',
    gridClass: 'lg:col-span-3 lg:row-span-1',
    shadow: 'shadow-lg group-hover:shadow-2xl'
  },
];

const Solutions = () => {
  return (
    <Section className="bg-[#f8f9fb] pt-16 pb-32 relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] pointer-events-none" 
           style={{ backgroundImage: `radial-gradient(#144066 1px, transparent 1px)`, backgroundSize: '40px 40px' }} />
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-secondary/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-primary/5 blur-[120px] rounded-full pointer-events-none" />

      <Container>
        {/* Header Section */}
        <div className="flex flex-col items-start gap-6 mb-10 lg:mb-24 max-w-5xl relative">
          <div className="inline-flex items-center gap-4 py-2 px-4 bg-white shadow-sm rounded-full border border-gray-100">
            <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
            <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-primary">Global Lighting Expertise</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-primary tracking-tight leading-[1.05]">
            Lighting Solutions for <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-primary">
              Every Space
            </span>
          </h2>
          
          <div className="w-24 h-1.5 bg-secondary rounded-full" />
          
          <p className="text-small md:text-small lg:text-small text-text-secondary leading-relaxed font-light max-w-3xl">
            Thoughtfully designed lighting for homes, businesses, and industries. 
            Merging technical precision with architectural artistry.
          </p>
        </div>

        {/* Asymmetric Premium Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 auto-rows-[280px] sm:auto-rows-[340px]">
          {solutions.map((item) => (
            <div 
                key={item.id} 
                className={`group relative overflow-hidden rounded-[32px] cursor-pointer transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] ${item.gridClass} ${item.shadow} hover:-translate-y-2`}
            >
                {/* Media Layer (Video or Image) */}
                <div className="absolute inset-0 transition-transform duration-[1200ms] cubic-bezier(0.19,1,0.22,1) group-hover:scale-110">
                    {item.video ? (
                        <video 
                            src={item.video} 
                            autoPlay 
                            muted 
                            loop 
                            playsInline
                            className="w-full h-full object-cover filter brightness-[0.8] contrast-[1.05]"
                        />
                    ) : (
                        <div 
                            className="w-full h-full bg-cover bg-center filter brightness-[0.85] contrast-[1.05] grayscale-[0.1] group-hover:grayscale-0"
                            style={{ backgroundImage: `url(${item.image})` }}
                        />
                    )}
                </div>

                {/* Progressive Depth Overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/30 to-transparent opacity-90 transition-opacity duration-700 group-hover:opacity-100" />
                
                {/* Hero/Featured Indicator */}
                {(item.isHero || item.isFeatured) && (
                  <div className="absolute top-8 left-8 p-1 px-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-[10px] font-bold text-white uppercase tracking-[0.2em] z-20">
                    {item.isHero ? 'Heritage' : 'Performance'} Spotlight
                  </div>
                )}

                {/* Card Content */}
                <div className="absolute inset-0 p-6 sm:p-8 lg:p-12 flex flex-col justify-end items-start z-10">
                    <div className="transform transition-all duration-700 group-hover:-translate-y-4">
                        <h3 className={`font-bold text-white tracking-tight leading-tight mb-3 
                          ${item.isHero ? 'text-4xl lg:text-5xl' : item.isFeatured ? 'text-3xl lg:text-4xl' : 'text-2xl lg:text-3xl'}`}
                        >
                          {item.title}
                        </h3>
                        
                        <p className={`text-white/70 font-light leading-relaxed max-w-lg transition-all duration-700 
                          ${item.isHero || item.isFeatured ? 'text-base opacity-100 mb-6' : 'text-sm opacity-0 group-hover:opacity-100 group-hover:mb-6 line-clamp-2'}
                        `}>
                            {item.desc}
                        </p>
                    </div>

                    {/* Elite CTA Interaction */}
                    <div className="flex items-center gap-4 transform translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-100">
                        <span className="text-[13px] font-bold text-white uppercase tracking-[0.3em]">Explore Solution</span>
                        <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center text-white shadow-xl shadow-secondary/40 transition-all duration-300 hover:scale-110 active:scale-95 group-hover:rotate-[360deg] duration-[1000ms]">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                        </div>
                    </div>
                </div>

                {/* Lighting Glint Effect on hover */}
                <div className="absolute top-0 -left-full w-1/2 h-full bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-[-25deg] transition-all duration-[1500ms] group-hover:left-[150%] pointer-events-none" />
            </div>
          ))}
        </div>

        {/* Section Refined Closing */}
        {/* <div className="mt-32 pt-16 border-t border-gray-200/60 flex flex-col items-center gap-10">
           
            
            <button className="group relative flex items-center gap-6 px-12 py-5 bg-primary text-white font-bold text-sm uppercase tracking-[0.3em] rounded-full overflow-hidden shadow-2xl hover:shadow-[#144066]/40 hover:-translate-y-1 transition-all duration-500">
               
                <svg className="w-5 h-5 relative z-10 transform group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
                <div className="absolute inset-0 bg-secondary translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
            </button>
        </div> */}
       <div className="border-t border-gray-200/60 flex justify-center items-center py-4">

  <div className="flex items-center gap-6 opacity-30 grayscale text-center">

    <span className="text-sm lg:text-base font-semibold tracking-[0.3em] text-primary">
      LUXURY
    </span>

    <span className="w-1.5 h-1.5 rounded-full bg-primary" />

    <span className="text-sm lg:text-base font-semibold tracking-[0.3em] text-primary">
      PRECISION
    </span>

    <span className="w-1.5 h-1.5 rounded-full bg-primary" />

    <span className="text-sm lg:text-base font-semibold tracking-[0.3em] text-primary">
      INNOVATION
    </span>

  </div>

</div>
      </Container>
    </Section>
  );
};

export default Solutions;
