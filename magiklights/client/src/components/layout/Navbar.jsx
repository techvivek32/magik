import React, { useState, useEffect } from 'react';
import Container from '../ui/Container';

const solutionsLinks = [
  {
    name: 'Home Solutions',
    subLinks: ['LED Lamps', 'LED Ceiling Lights', 'LED Panel Lights', 'LED Spot Lights', 'LED Battens', 'LED Downlights'],
  },
  {
    name: 'Retail Solutions',
    subLinks: ['Track Lights', 'Spotlight Pro', 'LED Display Panels', 'Cove Lighting', 'Accent Lights', 'Cabinet Lights'],
  },
  {
    name: 'Office Solutions',
    subLinks: ['LED Office Panels', 'Linear Lights', 'LED Battens', 'Recessed Downlights', 'Emergency Lights', 'Task Lighting'],
  },
  {
    name: 'Industry Solutions',
    subLinks: ['High Bay Lights', 'UFO LED Lights', 'Linear High Bay', 'Canopy Lights', 'Explosion Proof', 'Work Lights'],
  },
  {
    name: 'Outdoor Solutions',
    subLinks: ['Flood Lights', 'Garden Lights', 'Wall Lights', 'Pathway Lights', 'Bollard Lights', 'Security Lights'],
  },
  {
    name: 'Hospitality Solutions',
    subLinks: ['Cove Lighting', 'Pendant Lights', 'Wall Sconces', 'Decorative Lights', 'Pool Lights', 'Lounge Lighting'],
  },
  {
    name: 'Road Solutions',
    subLinks: ['Street Lights', 'Highway Lights', 'Tunnel Lights', 'Pole Lights', 'Traffic Lights', 'Junction Lights'],
  },
  {
    name: 'Area Solutions',
    subLinks: ['Sports Lights', 'High Mast Lights', 'Parking Lights', 'Plaza Lights', 'Stadium Lights', 'Airport Lights'],
  },
  {
    name: 'Landscape Solutions',
    subLinks: ['Garden Spotlights', 'In-Ground Lights', 'Wall Washers', 'Spike Lights', 'Underwater Lights', 'Step Lights'],
  },
  {
    name: 'Commercial Solutions',
    subLinks: ['Retail Downlights', 'Track Systems', 'Linear Pendants', 'Lobby Lighting', 'Signage Lights', 'Display Lighting'],
  },
];

const simpleMegaMenus = {
  'about us': {
    accent: '#144066',
    links: ['Company Profile', 'The Brand', 'Mission / Vision', 'Magik Pillars'],
    image: '/images/b1.avif',
    tagline: 'Lighting Up Billions of Lives with Magik.',
    sub: 'Two decades of illumination excellence across 30+ countries.',
  },
  'quality': {
    accent: '#22c55e',
    links: ['Magik Promises', 'Quality Focus', 'Certifications', 'Manufacturing Excellence'],
    image: '/images/c1.jpg',
    tagline: 'Lighting That Transforms Your Space.',
    sub: 'ISO-certified processes ensuring world-class reliability.',
  },
  'in focus': {
    accent: '#144066',
    links: ['Press Releases', 'News and Events', 'Media Kit', 'Magik Brochure', "C'nnect"],
    image: '/images/b3.jpg',
    tagline: 'Delighted Customers Drive Our Passion.',
    sub: 'Stories, insights and milestones from the Magik universe.',
  },
};

const ChevronDown = ({ className = '' }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
  </svg>
);

const ArrowRight = ({ className = '' }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
  </svg>
);

const Navbar = () => {
  const [isScrolled, setIsScrolled]         = useState(false);
  const [activeMegaMenu, setActiveMegaMenu] = useState(null);
  const [hoveredSolution, setHoveredSolution] = useState(solutionsLinks[0].name);
  const [isMobileOpen, setIsMobileOpen]     = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { name: 'About Us',  href: '#', hasMega: true },
    { name: 'Solutions', href: '#', hasMega: true },
    { name: 'Quality',   href: '#', hasMega: true },
    { name: 'In Focus',  href: '#', hasMega: true },
    { name: 'Blog',      href: '#', hasMega: false },
    { name: 'Ledpedia',  href: '#', hasMega: false },
  ];

  const activeSimple = activeMegaMenu && activeMegaMenu !== 'solutions'
    ? simpleMegaMenus[activeMegaMenu]
    : null;

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-[100] transition-all duration-500 ease-in-out ${
          isScrolled
            ? 'bg-white/96 backdrop-blur-2xl shadow-[0_4px_32px_rgba(20,64,102,0.1)]'
            : 'bg-white shadow-[0_1px_0_rgba(20,64,102,0.07)]'
        }`}
      >
        {/* Top accent gradient strip */}
        <div
          className="h-[2px] w-full"
          style={{ background: 'linear-gradient(90deg, #144066 0%, #de3e82 50%, #144066 100%)' }}
        />

        <Container className="h-[72px] flex items-center justify-between gap-8 xl:gap-12 px-6 lg:px-10 xl:px-14 relative max-w-[1400px]">

          {/* ── Logo ─────────────────────────────────────── */}
          <a href="/" className="shrink-0 flex items-center">
            <img
              src="/images/logo.png"
              alt="Magik Lighting"
              className={`transition-all duration-500 ${isScrolled ? 'h-9 lg:h-10' : 'h-10 lg:h-11'}`}
            />
          </a>

          {/* ── Desktop Nav Links ─────────────────────────── */}
          <div className="hidden lg:flex items-center h-full">
            {navLinks.map((link) => {
              const key = link.name.toLowerCase();
              const active = activeMegaMenu === key;
              return (
                <div
                  key={link.name}
                  className="group relative h-full flex items-center"
                  onMouseEnter={() => link.hasMega && setActiveMegaMenu(key)}
                  onMouseLeave={() => setActiveMegaMenu(null)}
                >
                  <a
                    href={link.href}
                    className={`flex items-center gap-1 px-3.5 xl:px-4 text-[11.5px] xl:text-[12.5px] font-semibold tracking-[0.1em] uppercase whitespace-nowrap transition-all duration-300 relative select-none
                      ${active ? 'text-secondary' : 'text-primary/75 hover:text-primary'}`}
                  >
                    {link.name}
                    {link.hasMega && (
                      <ChevronDown className={`w-2.5 h-2.5 transition-transform duration-300 mt-px opacity-60 group-hover:opacity-100 ${active ? 'rotate-180 opacity-100' : ''}`} />
                    )}
                    {/* Bottom slide-in indicator */}
                    <span
                      className={`absolute bottom-0 left-3.5 xl:left-4 right-3.5 xl:right-4 h-[2px] bg-secondary rounded-full origin-left transition-transform duration-300
                        ${active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`}
                    />
                  </a>
                </div>
              );
            })}
          </div>

          {/* ── Desktop CTAs ──────────────────────────────── */}
          <div className="hidden lg:flex items-center gap-3 xl:gap-4 shrink-0">
            {/* Vertical divider */}
            <div className="w-px h-5 bg-primary/10" />

            {/* Search */}
            <button
              className="w-9 h-9 rounded-full flex items-center justify-center text-primary/50 hover:text-secondary hover:bg-secondary/5 transition-all duration-300"
              aria-label="Search"
            >
              <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>

            {/* Buy on Amazon */}
            <a
              href="#"
              className="group hidden xl:flex items-center gap-2 px-3.5 py-1.5 rounded-lg border border-primary/8 hover:border-primary/15 hover:bg-primary/[0.02] transition-all duration-300"
            >
              <span className="w-[18px] h-[18px] bg-[#1a1a2e] rounded-[3px] flex items-center justify-center text-white text-[9px] font-black group-hover:bg-[#ff9900] transition-colors duration-300">
                A
              </span>
              <span className="text-[12px] font-medium text-primary/65 group-hover:text-primary transition-colors">
                Buy on <span className="text-orange-500 font-bold">amazon</span>
              </span>
            </a>

            {/* Magik Connect */}
            <button className="relative group overflow-hidden text-white text-[11px] xl:text-[12px] font-bold py-2.5 px-5 xl:px-6 rounded-full tracking-[0.14em] uppercase transition-all duration-300 hover:-translate-y-px hover:shadow-[0_8px_28px_rgba(222,62,130,0.45)] active:scale-[0.97]"
              style={{ background: 'linear-gradient(135deg, #de3e82 0%, #c72f6f 100%)' }}
            >
              <span className="relative z-10">Magik Connect</span>
              {/* Shine sweep */}
              <span className="absolute inset-0 -left-full bg-linear-to-r from-transparent via-white/20 to-transparent transition-all duration-700 group-hover:left-full" />
            </button>
          </div>

          {/* ── Mobile Hamburger ─────────────────────────── */}
          <button
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            className="lg:hidden w-10 h-10 flex flex-col items-center justify-center gap-[5px] z-50"
            aria-label="Toggle menu"
          >
            <span className={`w-6 h-0.5 bg-primary rounded-full transition-all duration-300 origin-center ${isMobileOpen ? 'rotate-45 translate-y-[7px]' : ''}`} />
            <span className={`w-6 h-0.5 bg-primary rounded-full transition-all duration-300 ${isMobileOpen ? 'opacity-0 scale-x-0' : ''}`} />
            <span className={`w-6 h-0.5 bg-primary rounded-full transition-all duration-300 origin-center ${isMobileOpen ? '-rotate-45 -translate-y-[7px]' : ''}`} />
          </button>

          {/* ── Solutions Mega Menu ───────────────────────── */}
          <div
            className={`absolute top-full left-0 w-full bg-white shadow-[0_20px_60px_rgba(20,64,102,0.12)] border-t border-primary/6 rounded-b-2xl overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] origin-top z-40
              ${activeMegaMenu === 'solutions' ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 -translate-y-2 pointer-events-none'}`}
            onMouseEnter={() => setActiveMegaMenu('solutions')}
            onMouseLeave={() => setActiveMegaMenu(null)}
          >
            <div className="max-w-[1400px] mx-auto flex">

              {/* ── Col 1: Category list ── */}
              <div className="w-55 xl:w-60 shrink-0 border-r border-primary/6 py-8 px-5 xl:px-6">
                <p className="text-[9px] font-bold text-secondary tracking-[0.3em] uppercase mb-4 flex items-center gap-2 px-2">
                  <span className="w-3 h-px bg-secondary" />
                  Solutions
                </p>
                <div className="flex flex-col gap-0.5">
                  {solutionsLinks.map((item) => {
                    const isActive = hoveredSolution === item.name;
                    return (
                      <button
                        key={item.name}
                        onMouseEnter={() => setHoveredSolution(item.name)}
                        className={`w-full text-left flex items-center gap-2.5 px-3 py-2.5 rounded-lg transition-all duration-200 group/cat
                          ${isActive
                            ? 'bg-secondary text-white shadow-[0_4px_12px_rgba(222,62,130,0.3)]'
                            : 'text-primary/65 hover:text-primary hover:bg-primary/4'
                          }`}
                      >
                        <span className={`w-1.5 h-1.5 rounded-full shrink-0 transition-all duration-200
                          ${isActive ? 'bg-white' : 'bg-secondary/40 group-hover/cat:bg-secondary'}`}
                        />
                        <span className="text-[12.5px] font-medium leading-snug">{item.name}</span>
                        {isActive && <ArrowRight className="w-3 h-3 ml-auto text-white/80 shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* ── Col 2: Sub-links for active category ── */}
              <div className="flex-1 min-w-0 py-8 px-8 xl:px-10 border-r border-primary/6">
                {solutionsLinks.map((item) => (
                  <div
                    key={item.name}
                    className={`transition-all duration-300 ${hoveredSolution === item.name ? 'block' : 'hidden'}`}
                  >
                    <p className="text-[9px] font-bold text-secondary tracking-[0.3em] uppercase mb-5 flex items-center gap-2">
                      <span className="w-3 h-px bg-secondary" />
                      {item.name}
                    </p>
                    <div className="grid grid-cols-2 gap-x-8 gap-y-1">
                      {item.subLinks.map((sub) => (
                        <a
                          key={sub}
                          href="#"
                          className="group/sub flex items-center gap-2.5 py-2.5 border-b border-primary/5 hover:border-secondary/30 transition-all duration-200"
                        >
                          <ArrowRight className="w-3 h-3 text-secondary/50 group-hover/sub:text-secondary -translate-x-1 group-hover/sub:translate-x-0 transition-all duration-200 shrink-0" />
                          <span className="text-[13px] font-medium text-primary/65 group-hover/sub:text-primary transition-colors duration-200">
                            {sub}
                          </span>
                        </a>
                      ))}
                    </div>
                    <a
                      href="#"
                      className="group/all mt-6 inline-flex items-center gap-2 text-[11px] font-bold text-secondary uppercase tracking-[0.2em] hover:gap-3 transition-all duration-200"
                    >
                      View All {item.name}
                      <ArrowRight className="w-3 h-3" />
                    </a>
                  </div>
                ))}
              </div>

              {/* ── Col 3: Feature card ── */}
              <div className="w-70 xl:w-80 shrink-0 py-8 px-6 xl:px-8 flex flex-col gap-5">
                <div className="relative flex-1 min-h-45 rounded-xl overflow-hidden shadow-[0_8px_32px_rgba(0,0,0,0.14)] group/img">
                  <img
                    src="https://images.unsplash.com/photo-1542724962-e7025859574d?auto=format&fit=crop&q=80&w=800"
                    alt="Featured Solution"
                    className="w-full h-full object-cover group-hover/img:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-primary/90 via-primary/25 to-transparent" />
                  <div className="absolute bottom-5 left-5 right-5 text-white">
                    <p className="text-[9px] font-bold uppercase tracking-[0.3em] text-secondary mb-1">Showcase</p>
                    <h4 className="text-[14px] font-bold leading-snug">Innovative Lighting<br />for Modern Spaces</h4>
                  </div>
                </div>
                <div>
                  <p className="text-[11.5px] text-primary/50 leading-relaxed">
                    High-end architectural lighting — clean lines, superior performance, worldwide.
                  </p>
                  <a
                    href="#"
                    className="group/cta mt-3 inline-flex items-center gap-1.5 text-[11px] font-bold text-primary hover:text-secondary transition-colors duration-200 uppercase tracking-[0.15em]"
                  >
                    Browse Collection
                    <ArrowRight className="w-3 h-3 transform group-hover/cta:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>

            </div>
          </div>

          {/* ── Simple Mega Menus (About / Quality / In Focus) ── */}
          <div
            className={`absolute top-full left-0 w-full bg-white shadow-[0_20px_60px_rgba(20,64,102,0.12)] border-t border-primary/6 rounded-b-2xl overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] origin-top z-40
              ${activeSimple ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 -translate-y-2 pointer-events-none'}`}
            onMouseEnter={() => activeMegaMenu && setActiveMegaMenu(activeMegaMenu)}
            onMouseLeave={() => setActiveMegaMenu(null)}
          >
            {activeSimple && (
              <div className="max-w-[1400px] mx-auto px-10 xl:px-14 py-10 flex gap-12 xl:gap-16 items-stretch">

                {/* Left: links */}
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-[10px] font-bold tracking-[0.3em] uppercase mb-7 flex items-center gap-2"
                      style={{ color: activeSimple.accent }}>
                      <span className="w-4 h-px" style={{ background: activeSimple.accent }} />
                      Quick Links
                    </p>
                    <div className="flex flex-col gap-3">
                      {activeSimple.links.map((name) => (
                        <a
                          key={name}
                          href="#"
                          className="group/item flex items-center gap-3 py-1"
                        >
                          <span className="w-1 h-1 rounded-full bg-primary/20 group-hover/item:bg-secondary group-hover/item:scale-150 transition-all duration-300 shrink-0" />
                          <span className="text-[14px] font-medium text-primary/70 group-hover/item:text-primary transition-colors duration-200">
                            {name}
                          </span>
                          <ArrowRight className="w-3 h-3 text-secondary opacity-0 group-hover/item:opacity-100 -translate-x-1 group-hover/item:translate-x-0 transition-all duration-200" />
                        </a>
                      ))}
                    </div>
                  </div>
                  <p className="mt-8 text-[13px] font-light text-primary/40 italic leading-relaxed border-t border-primary/6 pt-5">
                    {activeSimple.sub}
                  </p>
                </div>

                {/* Right: editorial image */}
                <div className="w-[320px] xl:w-[380px] shrink-0">
                  <div className="relative h-full min-h-[220px] rounded-2xl overflow-hidden shadow-[0_8px_32px_rgba(0,0,0,0.14)] group/img">
                    <img
                      src={activeSimple.image}
                      alt=""
                      className="w-full h-full object-cover group-hover/img:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-primary/90 via-primary/30 to-transparent" />
                    <div className="absolute bottom-6 left-6 right-6">
                      <p className="text-[9px] font-bold tracking-[0.3em] uppercase text-secondary mb-2">Magik Lighting</p>
                      <p className="text-white text-[15px] font-bold leading-snug">{activeSimple.tagline}</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

        </Container>
      </nav>

      {/* ── Mobile Menu ───────────────────────────────────── */}
      <div
        className={`fixed inset-0 z-[90] lg:hidden transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] flex flex-col
          ${isMobileOpen ? 'visible opacity-100' : 'invisible opacity-0'}`}
        style={{ background: '#f8f9fb' }}
      >
        {/* Top accent */}
        <div className="h-[2px] shrink-0" style={{ background: 'linear-gradient(90deg, #144066 0%, #de3e82 50%, #144066 100%)' }} />

        {/* Header row */}
        <div className="h-[72px] flex items-center justify-between px-6 bg-white shadow-[0_1px_0_rgba(20,64,102,0.06)] shrink-0">
          <img src="/images/logo.png" alt="Magik Lighting" className="h-9" />
          <button
            onClick={() => setIsMobileOpen(false)}
            className="w-9 h-9 rounded-full bg-primary/5 flex items-center justify-center text-primary"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Links */}
        <div className="flex-1 overflow-y-auto px-6 pt-8 pb-6 flex flex-col gap-1">
          {navLinks.map((link, i) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsMobileOpen(false)}
              className="flex items-center justify-between py-4 border-b border-primary/6 group"
              style={{ transitionDelay: `${i * 40}ms` }}
            >
              <span className="text-[20px] font-bold text-primary group-hover:text-secondary transition-colors tracking-tight">
                {link.name}
              </span>
              <ArrowRight className="w-4 h-4 text-primary/25 group-hover:text-secondary group-hover:translate-x-1 transition-all duration-200" />
            </a>
          ))}
        </div>

        {/* Footer CTAs */}
        <div className="px-6 pb-10 pt-6 flex flex-col gap-4 bg-white border-t border-primary/6 shrink-0">
          <button
            className="w-full py-3.5 rounded-full text-white text-[13px] font-bold tracking-[0.15em] uppercase shadow-[0_8px_28px_rgba(222,62,130,0.35)]"
            style={{ background: 'linear-gradient(135deg, #de3e82 0%, #c72f6f 100%)' }}
          >
            Magik Connect
          </button>
          <a
            href="#"
            className="w-full py-3 rounded-full border border-primary/15 text-center text-[12px] font-semibold text-primary/70 flex items-center justify-center gap-2"
          >
            <span className="w-4 h-4 bg-[#1a1a2e] rounded-[3px] flex items-center justify-center text-white text-[8px] font-black">A</span>
            Buy on <span className="text-orange-500 font-bold">amazon</span>
          </a>
        </div>
      </div>
    </>
  );
};

export default Navbar;
