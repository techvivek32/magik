import React from 'react';

const Section = ({
  children,
  className = '',
  bgAlt = false,
  id = '',
  style = {}
}) => {
  return (
    <section
      id={id}
      className={`py-20 ${className.includes('bg-') ? '' : (bgAlt ? 'bg-bg-alt' : 'bg-white')} ${className}`}
      style={style}
    >
      {children}
    </section>
  );
};

export default Section;
