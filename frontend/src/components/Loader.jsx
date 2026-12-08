import React from 'react';

export const Loader = ({ size = 'md', text = 'Loading...' }) => {
  const sizeClasses = {
    sm: 'w-6 h-6 border-2',
    md: 'w-10 h-10 border-3',
    lg: 'w-14 h-14 border-4',
  };

  return (
    <div className="flex flex-col items-center justify-center p-8 text-center space-y-4">
      <div
        className={`${sizeClasses[size] || sizeClasses.md} rounded-full border-[#DFDFDF] border-t-[#FFD369] animate-spin`}
      />
      {text && <p className="text-sm font-medium text-[#393E46] tracking-wide">{text}</p>}
    </div>
  );
};
