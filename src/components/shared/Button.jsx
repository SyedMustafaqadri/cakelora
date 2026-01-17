import React from 'react';

const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  className = '', 
  ...props 
}) => {
  const baseStyles = 'inline-flex items-center justify-center rounded-full font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 cursor-pointer active:scale-95';
  
  const variants = {
    primary: 'bg-crushed-berry-500 text-white hover:bg-pink-700 shadow-lg hover:shadow-xl focus:ring-pink-500',
    secondary: 'bg-white text-crushed-berry-500 hover:bg-pink-50 border border-current shadow-sm hover:shadow-md focus:ring-pink-300',
    outline: 'bg-transparent border border-crushed-berry-500 text-crushed-berry-500 hover:bg-pink-50',
    ghost: 'text-crushed-berry-500 hover:bg-pink-100/50',
  };

  const sizes = {
    sm: 'px-4 py-1.5 text-sm',
    md: 'px-6 py-2.5 text-base',
    lg: 'px-8 py-3.5 text-lg',
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
