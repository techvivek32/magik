import React from 'react';
import Section from '../ui/Section';
import Container from '../ui/Container';

const trustItems = [
  {
    id: 1,
    title: 'BIS',
    subtitle: 'Certified',
    image: '/images/g1_files/bis-bee.png',
  },
  {
    id: 2, 
    title: 'BEE',
    subtitle: 'Certified',
    image: '/images/g1_files/bee.png',
  },
  {
    id: 3,
    title: '2 YEAR REPLACEMENT',
    subtitle: 'Warranty',
    note: '*1 year bulbs & battens',
    image: '/images/g1_files/2-year.png',
  },
  {
    id: 4,
    title: 'CONSUMER',
    subtitle: 'Safety',
    image: '/images/g1_files/consumer.png',
  }
];

const Features = () => {
  return (
    <Section className="bg-white overflow-hidden border-b border-gray-50 !p-0 !m-0 relative">
      
      {/* Top Section with Background */}
      <div className="relative pt-12 lg:pt-16 pb-12 lg:pb-16 w-full z-10 bg-white">
        <div 
           className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-[1] pointer-events-none"
           style={{ backgroundImage: 'url(/images/back1.jpg)' }}
        />
        <Container className="relative z-10">
          {/* Premium Brand Narrative */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            
            {/* Left: Branding Identity (4 cols) */}
           <div className="lg:col-span-5 flex flex-col items-start gap-8 relative z-10">
  
  {/* LEFT CONTENT */}
  <div className="flex flex-col gap-3">
    
    <div className="flex items-center gap-3 mb-2">
      <span className="w-8 h-[1px] bg-[#FF4D6D]" />
      <span className="text-white/70 text-[10px] font-black tracking-[0.4em] uppercase">
        About Us
      </span>
    </div>

    <h2 className="text-3xl sm:text-4xl lg:text-6xl font-black text-white tracking-tight leading-[1.1] uppercase">
      Magik <br />
      <span className="font-light text-white/80">LED Lights</span>
    </h2>

    <div className="w-12 h-1 bg-[#FF4D6D] mt-4 rounded-full" />
  </div>

  {/* TAGS */}
  <div className="flex flex-wrap items-center gap-x-6 gap-y-3 py-4 px-4 border border-white/10 w-full backdrop-blur-md bg-white/5 rounded-lg">
    
    <span className="text-[10px] font-black text-white/60 tracking-[0.2em] uppercase">
      Manufacturing
    </span>

    <span className="w-1 h-1 bg-white/30 rounded-full hidden sm:block" />

    <span className="text-[10px] font-black text-white/60 tracking-[0.2em] uppercase">
      Marketing
    </span>

    <span className="w-1 h-1 bg-white/30 rounded-full hidden sm:block" />

    <span className="text-[10px] font-black text-white/60 tracking-[0.2em] uppercase">
      Monitoring
    </span>

  </div>
</div>


{/* RIGHT SECTION */}
<div className="lg:col-span-7 flex flex-col gap-8 lg:pl-8 relative z-10">

  <div className="relative backdrop-blur-md bg-black/30 border border-white/10 rounded-xl p-6 lg:p-8">

    <h3 className="text-2xl lg:text-3xl font-bold text-white leading-tight mb-6 max-w-2xl">
      LED lights are the latest choice for{" "}
      <span className="text-[#FF4D6D]">smart and sustainable</span>{" "}
      functioning.
    </h3>

    <div className="space-y-6">
      
      <p className="text-lg text-white/70 leading-relaxed font-medium italic border-l-2 border-[#FF4D6D]/40 pl-6 py-2">
        "With LED being the new technology, LED lights are now available in a wide range to suit your home 
        as well as outdoor needs. Explore how Magik enhances the power of LED lights and illuminates 
        your world with smart solutions."
      </p>

      <p className="text-base text-white/80 leading-relaxed font-light max-w-2xl">
        Explore how Magik enhances the power of LED lights that illuminates 
        your world with its smart solutions — empowered with innovative thinking 
        and global-standard engineering.
      </p>

    </div>
  </div>

</div>

          </div>
        </Container>
      </div>

      {/* Global Standards Trust Strip (More Compact & Premium) */}
      {/* <div className="relative z-20 bg-white shadow-[0_-15px_30px_rgba(0,0,0,0.02)] ">
        <Container>
          <div className="py-10 border-t border-gray-100/50">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12 items-center ">
              {trustItems.map((item) => (
                <div key={item.id} className="flex flex-col items-center gap-4 group cursor-default transition-all duration-300 ">
                  <div className="h-20 w-full flex items-center justify-center  group-hover:opacity-100 transition-all duration-500 ">
                    <img 
                      src={item.image} 
                      alt={item.title} 
                      className="max-h-full max-w-[140px] object-contain transition-transform duration-500 group-hover:scale-105" 
                    />
                  </div>
                  <div className="flex flex-col items-center text-center px-4">
                    <span className="text-sm font-black text-primary tracking-tight transition-colors group-hover:text-secondary uppercase">{item.title}</span>
                    <span className="text-[9px] font-bold text-text-secondary tracking-[0.2em] uppercase opacity-50">{item.subtitle}</span>
                    {item.note && (
                      <span className="text-[8px] text-text-secondary/40 mt-1 italic leading-none">{item.note}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </div> */}
      <div className="relative z-20 bg-[#FAFAFA]">
  <Container>
    
    <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-gray-200 to-transparent" />

    <div className="py-12">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-10 items-stretch">

        {trustItems.map((item) => (
          <div 
            key={item.id} 
            className="relative overflow-hidden flex flex-col items-center gap-4 group cursor-default transition-all duration-500 
            bg-gradient-to-br from-[#23405E] to-[#102030] backdrop-blur-md border border-[#23405E]/40 rounded-xl p-6 
            hover:shadow-[0_15px_40px_rgba(35,64,94,0.3)] hover:-translate-y-1"
          >
            {/* Ambient inner glow effect */}
            <div className="absolute inset-0 bg-gradient-to-t from-transparent to-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

            {/* Logo */}
            <div className="relative z-10 h-20 w-full flex items-center justify-center 
              bg-white/95 rounded-lg border border-white/20 
              group-hover:bg-white transition-all duration-500 shadow-[0_4px_15px_rgba(0,0,0,0.1)]">
              
              <img 
                src={item.image} 
                alt={item.title} 
                className="max-h-[85%] max-w-[120px] object-contain transition-transform duration-500 group-hover:scale-105"
              />
            </div>

            {/* Text */}
            <div className="relative z-10 flex flex-col items-center text-center mt-1">
              <span className="text-sm font-bold text-white tracking-wide uppercase group-hover:text-blue-100 transition-colors">
                {item.title}
              </span>

              <span className="text-[10px] font-semibold text-blue-200/70 tracking-[0.25em] uppercase mt-1">
                {item.subtitle}
              </span>

              {item.note && (
                <span className="text-[10px] text-blue-200/50 mt-1.5 italic font-light">
                  {item.note}
                </span>
              )}
            </div>

          </div>
        ))}

      </div>
    </div>
  </Container>
</div>

    </Section>
  );
};

export default Features;
