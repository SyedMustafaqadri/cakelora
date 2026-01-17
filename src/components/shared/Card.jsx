import React from 'react';

const Card = ({ children, className = '', hover = true, ...props }) => {
  return (
    <div 
      className={`
        bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-pink-100 
        ${hover ? 'hover:shadow-xl hover:-translate-y-1 transition-all duration-300' : 'shadow-sm'}
        ${className}
      `} 
      {...props}
    >
      {children}
    </div>
  );
};

export default Card;
