import React from 'react';

const Button = ({ 
  children, 
  variant = 'primary', 
  className = '', 
  ...props 
}) => {
  const baseStyles = 'inline-flex items-center justify-center px-6 py-3 rounded-[8px] font-medium transition-all duration-300 ease-in-out hover:scale-105 active:scale-95';
  
  const variants = {
    primary: 'bg-secondary text-white hover:bg-secondary/90 shadow-md',
    secondary: 'bg-accent-blue text-white hover:bg-accent-blue/90 shadow-sm',
    outline: 'border-2 border-secondary text-secondary hover:bg-secondary hover:text-white',
    ghost: 'text-primary hover:bg-bg-alt'
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
