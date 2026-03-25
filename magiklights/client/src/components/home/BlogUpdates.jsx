import React, { useState } from 'react';
import Section from '../ui/Section';
import Container from '../ui/Container';

const blogPosts = [
  {
    id: 1,
    title: 'CENTURY LED UNVEILS MAGIK – AN LED LIGHTING SOLUTION THAT WILL TRANSFORM SPACES',
    desc: 'Kolkata, October 02, 2016: CenturyLED, a futuristic lighting solutions provider headquartered in Kolkata, has unveiled its flagship brand offering–MAGIK....',
    date: 'Oct 02, 2016',
    image: '/images/b1.avif',
  },
  {
    id: 2,
    title: 'CENTURY LED TARGETS RS 100 CRORE TOPLINE',
    desc: "Floated a year and a half ago by the promoters of Century Plyboards', Century LED is targeting a Rs 100........",
    date: 'Nov 12, 2017',
    image: '/images/b2.jpg',
  },
  {
    id: 3,
    title: "CENTURY LED AIMS RS 100CR SALES IN FY'18",
    desc: "Century LED Ltd, the lighting company owned by Century Plyboards' promoters, is targeting revenues........",
    date: 'Nov 12, 2017',
    image: '/images/b3.jpg',
  }
];

const BlogUpdates = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const activePost = blogPosts[activeIndex];

  return (
    <Section className="bg-white py-12 lg:py-16 border-t border-gray-100">
      <Container>
        <div className="flex flex-col md:flex-row gap-8 lg:gap-20">
          
          {/* Left Column */}
          <div className="md:w-1/2 flex flex-col">
            <h2 className="text-2xl lg:text-3xl font-bold text-[#1E3F66] mb-2 uppercase tracking-wide">
              OUR BLOG
            </h2>
            <div className="w-16 h-1.5 bg-gradient-to-r from-[#1E3F66] to-[#CC4380] mb-8 rounded-full" />
            
            <div className="w-full aspect-[4/3] mb-8 bg-gray-100 overflow-hidden rounded-xl border-t-2 border-r-2 border-l-4 border-b-4 border-[#1E3F66] relative shadow-lg group">
              <div className="absolute inset-0 bg-gradient-to-tr from-[#1E3F66]/20 to-transparent mix-blend-multiply pointer-events-none z-10" />
              <img 
                src={activePost.image} 
                alt={activePost.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            
            <h3 className="text-lg font-bold text-[#1E3F66] mb-3 uppercase leading-snug">
              {activePost.title}
            </h3>
            <div className="relative pl-5 py-1 mb-3">
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-[#1E3F66] to-[#CC4380] rounded-full" />
              <p className="text-gray-600 text-sm leading-relaxed">
                {activePost.desc}
              </p>
            </div>
            <span className="text-[#CC4380] text-[13px] font-bold tracking-widest uppercase mt-2">
              {activePost.date}
            </span>
          </div>

          {/* Right Column */}
          <div className="md:w-1/2 flex flex-col">
            <h2 className="text-2xl lg:text-3xl font-bold text-[#1E3F66] mb-2 uppercase tracking-wide">
              LATEST UPDATES
            </h2>
            <div className="w-24 h-1.5 bg-gradient-to-r from-[#1E3F66] to-[#CC4380] mb-8 rounded-full" />
            
            <div className="flex flex-col border-t border-gray-200">
              {blogPosts.map((post, index) => (
                <div 
                  key={post.id} 
                  className={`py-6 px-6 border-b border-gray-200 cursor-pointer transition-all duration-300 relative overflow-hidden group ${
                    activeIndex === index 
                      ? 'opacity-100 bg-gray-50 shadow-inner' 
                      : 'opacity-60 hover:opacity-100 hover:bg-gray-50/50'
                  }`}
                  onClick={() => setActiveIndex(index)}
                >
                  {/* Active Indicator Border */}
                  <div className={`absolute left-0 top-0 bottom-0 w-1.5 transition-all duration-300 ${
                    activeIndex === index 
                      ? 'bg-gradient-to-b from-[#1E3F66] via-[#CC4380] to-[#1E3F66] scale-y-100 opacity-100' 
                      : 'bg-[#1E3F66] scale-y-0 opacity-0 group-hover:scale-y-100 group-hover:opacity-30'
                  } origin-center`} />

                  <h4 className={`text-[15px] font-bold mb-2 uppercase leading-snug transition-colors ${activeIndex === index ? 'text-[#1E3F66]' : 'text-[#1a1a1a] group-hover:text-[#1E3F66]'}`}>
                    {post.title}
                  </h4>
                  <p className="text-gray-500 mb-2 text-sm line-clamp-2 leading-relaxed">
                    {post.desc}
                  </p>
                  <span className={`text-[13px] font-bold tracking-wider uppercase transition-colors ${activeIndex === index ? 'text-[#CC4380]' : 'text-gray-400 group-hover:text-[#CC4380]'}`}>
                    {post.date}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-8 flex">
              <button className="relative overflow-hidden group border-2 border-[#1E3F66] px-8 py-3 text-xs font-bold uppercase tracking-widest text-[#1E3F66] hover:text-white transition-colors duration-300 rounded-lg shadow-sm hover:shadow-[#CC4380]/30 hover:shadow-lg">
                <span className="relative z-10 transition-colors duration-300 group-hover:text-white">READ MORE</span>
                <div className="absolute inset-0 bg-gradient-to-r from-[#1E3F66] to-[#CC4380] translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-500 ease-in-out" />
              </button>
            </div>
          </div>

        </div>
      </Container>
    </Section>
  );
};

export default BlogUpdates;
