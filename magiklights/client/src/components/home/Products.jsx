import React from 'react';
import Section from '../ui/Section';
import Container from '../ui/Container';
import Button from '../ui/Button';

const Products = () => {
  return (
    <Section className="bg-bg-alt py-12 lg:py-16">
      <Container>
        {/* Header Section */}
        <div className="flex flex-col items-center text-center gap-4 mb-8 lg:mb-16 max-w-2xl mx-auto">
          <span className="text-secondary text-xs font-bold tracking-[0.3em] uppercase">Desirable Spaces</span>
          <h2 className="text-4xl lg:text-5xl font-bold text-primary tracking-tight">
            Featured <span className="text-text-primary">Products</span>
          </h2>
          <div className="w-16 h-1 bg-secondary mt-2 rounded-full" />
        </div>

        {/* Feature Spotlight Card */}
        <div className="bg-white rounded-[24px] overflow-hidden shadow-[0_15px_40px_rgba(0,0,0,0.08)] flex flex-col lg:flex-row lg:h-[420px]">
          
        {/* Left Side: Product Highlight */}
{/* Left Side: Product Highlight */}
<div className="flex-1 px-6 py-6 lg:px-10 lg:py-8 flex flex-col h-full">

  {/* Heading */}
  <div className="flex flex-col gap-1 mb-4">
    <span className="text-secondary text-[10px] font-bold uppercase tracking-[0.25em]">
      Areal Solutions
    </span>
    <h3 className="text-2xl lg:text-3xl font-bold text-primary">
      Flood Lights
    </h3>
  </div>

  {/* Image + Paragraph Row */}
  <div className="flex flex-col sm:flex-row gap-6 sm:gap-8 flex-1 items-start">

    {/* Image (Shifted Up + Less Padding) */}
    <div className="relative flex-shrink-0 -mt-2">
      <div className="rounded-xl bg-gradient-to-b from-gray-100 to-gray-50 p-3">
        <img 
          src="/images/f1.jpg" 
          alt="Flood Lights" 
          className="h-56 lg:h-64 object-contain transition-transform duration-500 hover:scale-105"
        />
      </div>

      {/* Glow */}
      <div className="absolute -bottom-5 -left-5 w-28 h-28 bg-secondary/10 blur-2xl rounded-full" />
    </div>

    {/* Paragraph (Smaller + Tighter) */}
    <p className="flex-1 text-sm text-text-secondary leading-relaxed font-light">
      Engineered for maximum coverage and reliability, our premium flood lights 
      are designed to illuminate large-scale outdoor environments with precision 
      and consistency. Built using advanced optics and high-performance materials, 
      they ensure uniform brightness and long operational life.
    </p>
     

  </div>
<Button 
      variant="primary" 
      className="!px-7 !py-2.5 text-sm shadow-md hover:shadow-lg transition-all duration-300"
    >
      Explore Product
    </Button>
  {/* Push CTA Down */}
  <div className="flex-grow" />

  {/* Divider */}
  <div className="h-[1px] w-full bg-gray-200 my-5" />

  {/* CTA */}
  <div className="flex items-center justify-between">
    <span className="text-xs text-text-secondary/60">
      View specifications & details
    </span>

   
  </div>

</div>

          {/* Right Side: Visual Brand Story (YouTube) */}
          <div className="flex-1 relative overflow-hidden group bg-black min-h-65 lg:min-h-0">
            <div className="absolute inset-0 z-0 overflow-hidden">
               <iframe 
                width="100%" 
                height="100%" 
                src="https://www.youtube.com/embed/3mE6jT6zgj4?autoplay=1&mute=1&loop=1&playlist=3mE6jT6zgj4&controls=0" 
                title="YouTube video player" 
                frameBorder="0" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                allowFullScreen
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 aspect-video min-w-full min-h-full object-cover"
              />
            </div>

            {/* Premium Editorial Overlay (Subtle) */}
            <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent pointer-events-none" />
            
            {/* Top Badge */}
            <div className="absolute top-10 right-10 z-20">
               <div className="px-4 py-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-[10px] font-bold text-white uppercase tracking-[0.3em]">
                  Brand Story
               </div>
            </div>

            {/* Bottom Content Overlay (Interactive) */}
            <div className="absolute bottom-12 left-12 right-12 z-20 pointer-events-none group-hover:opacity-0 transition-opacity duration-500">
                <p className="text-white/60 text-xs tracking-[0.3em] uppercase mb-4">Immersive Experience</p>
               
            </div>

            {/* Light Pulse Glow in Corner */}
            <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-secondary/20 rounded-full blur-[100px] pointer-events-none" />
          </div>

        </div>

        {/* Optional Section Divider */}
        <div className="mt-16 w-full h-[1px] bg-gradient-to-r from-transparent via-gray-200 to-transparent" />
      </Container>
    </Section>
  );
};

export default Products;
