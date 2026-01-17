import React from 'react';

const SectionTitle = ({ title, subtitle, align = 'center', className = '' }) => {
  const alignment = {
    left: 'text-left',
    center: 'text-center mx-auto',
    right: 'text-right ml-auto',
  };

  return (
    <div className={`mb-12 max-w-3xl ${alignment[align]} ${className}`}>
      {subtitle && (
        <span className="block text-crushed-berry-500 font-medium tracking-wide text-sm uppercase mb-2">
          {subtitle}
        </span>
      )}
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
        {title}
      </h2>
      <div className={`h-1 w-20 bg-linear-to-r from-crushed-berry-500 to-pink-400 mt-4 rounded-full ${align === 'center' ? 'mx-auto' : ''}`} />
    </div>
  );
};

export default SectionTitle;
