import React, { useState } from 'react';
import Container from '../ui/Container';

const footerData = {
  about: {
    title: 'About Magik',
    links: ['Company Profile', 'The Brand', 'Mission / Vision statements', 'Magik Pillars']
  },
  solutions: {
    title: 'Magik Solutions',
    links: [
      'Home Solutions', 'Retail Solutions', 'Office Solutions', 'Industry Solutions',
      'Outdoor Solutions', 'Hospitality Solutions', 'Road Solutions', 'Areal Solutions',
      'Landscape Solutions', 'Commercial Solutions'
    ]
  },
  delights: {
    title: 'Magik Delights',
    links: ['Magik Promises', 'Quality Focus', 'Certifications', 'Manufacturing Excellence']
  },
  focus: {
    title: 'In Focus',
    links: ['Press Releases', 'News and Events', 'Media Kit', 'Magik Brochure', "C'nnect"]
  },
  other: {
    title: 'Other Links',
    links: ['Retailer Locator', 'SAVE with Magik', 'Careers', 'Magik Touch', 'Enquire Now', 'Feedback']
  }
};

const Footer = () => {
  const [openSection, setOpenSection] = useState(null);

  const toggleSection = (section) => {
    setOpenSection(openSection === section ? null : section);
  };

  return (
    <footer className="bg-primary text-white">
      
      {/* 1. Top CTA Strip */}
      <div className="bg-white py-16 border-b border-gray-100">
        <Container className="flex flex-col items-center text-center gap-6 px-4">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-primary max-w-4xl leading-snug">
                LED Lights are the Latest Choice for <span className="text-secondary">Smart</span> and <span className="text-secondary">Sustainable</span> Functioning.
            </h2>
            <a href="#" className="group flex items-center gap-2 text-sm font-bold text-primary uppercase tracking-[0.2em] border-b-2 border-secondary pb-1 hover:text-secondary transition-all">
                Read More
                <span className="transform group-hover:translate-x-1 transition-transform">→</span>
            </a>
        </Container>
      </div>

      {/* 2. Main Footer */}
      <div className="py-20 lg:py-24">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-10 lg:gap-8">
            
            {/* Logo/Brand (Optional but Premium) */}
            <div className="lg:col-span-1 hidden lg:block">
               <img 
                 src="/images/logo.png" 
                 alt="Magik Logo" 
                 className="h-12 object-contain brightness-0 invert opacity-90 mb-8"
               />
               <p className="text-white/50 text-xs leading-relaxed">
                 Transforming spaces with innovative, sustainable lighting solutions since 2020.
               </p>
            </div>

            {/* Link Columns */}
            {Object.entries(footerData).map(([key, section]) => (
              <div key={key} className="flex flex-col gap-6">
                <button 
                  className="flex items-center justify-between w-full lg:cursor-default text-left group"
                  onClick={() => toggleSection(key)}
                >
                  <h4 className="text-[13px] font-bold uppercase tracking-[0.15em] text-white">
                    {section.title}
                  </h4>
                  <span className={`lg:hidden transition-transform duration-300 ${openSection === key ? 'rotate-180' : ''}`}>
                    ▼
                  </span>
                </button>
                <ul className={`flex flex-col gap-3 transition-all duration-300 lg:flex ${openSection === key ? 'flex' : 'hidden md:flex'}`}>
                  {section.links.map((link) => (
                    <li key={link}>
                      <a 
                        href="#" 
                        className="text-[14px] text-white/70 hover:text-secondary transition-colors duration-200 block relative group w-fit"
                      >
                        {link}
                        <span className="absolute -bottom-0.5 left-0 w-0 h-[1px] bg-secondary transition-all duration-300 group-hover:w-full" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            {/* Contact Info */}
            <div className="flex flex-col gap-6 lg:col-span-1 md:col-span-full lg:md:col-span-1 border-t lg:border-t-0 pt-8 lg:pt-0 border-white/10">
              <h4 className="text-[13px] font-bold uppercase tracking-[0.15em] text-white">Contact Info</h4>
              <ul className="flex flex-col gap-5">
                <li className="flex items-start gap-3 group">
                   <div className="mt-1 text-sky-blue group-hover:text-secondary transition-colors">
                     <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                     </svg>
                   </div>
                   <div className="flex flex-col text-[14px]">
                      <a href="mailto:infod@magiklights.com" className="text-white/70 hover:text-secondary mb-1 transition-colors">infod@magiklights.com</a>
                      <a href="mailto:helpdesk@magiklights.com" className="text-white/70 hover:text-secondary transition-colors">helpdesk@magiklights.com</a>
                   </div>
                </li>
                <li className="flex items-start gap-3 group">
                   <div className="mt-1 text-sky-blue group-hover:text-secondary transition-colors">
                     <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                     </svg>
                   </div>
                   <div className="flex flex-col text-[14px]">
                      <span className="text-white/50 text-[10px] uppercase font-bold tracking-widest mb-1">Toll Free Number</span>
                      <a href="tel:18003451345" className="text-white font-bold tracking-wider hover:text-secondary transition-colors">1800 345 1345</a>
                   </div>
                </li>
              </ul>
              
              {/* Social Icons (Bonus Premium Touch) */}
              <div className="flex items-center gap-4 mt-4">
                 {[1,2,3,4].map(i => (
                    <a key={i} href="#" className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center hover:bg-secondary hover:border-secondary transition-all">
                       <span className="text-[10px]">●</span>
                    </a>
                 ))}
              </div>
            </div>

          </div>
        </Container>
      </div>

      {/* 3. Bottom Bar */}
      <div className="border-t border-white/5 py-8 bg-black/10">
        <Container className="flex flex-col sm:flex-row justify-between items-center gap-4 text-white/40 text-[12px] font-medium tracking-wide">
          <div>© 2020 Magik LED. All Rights Reserved.</div>
          <div className="flex items-center gap-8 uppercase">
            <a href="#" className="hover:text-white transition-colors">Terms of Use</a>
            <a href="#" className="hover:text-white transition-colors">Sitemap</a>
          </div>
        </Container>
      </div>

    </footer>
  );
};

export default Footer;
