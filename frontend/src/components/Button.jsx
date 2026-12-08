import React from 'react';
import { Loader2 } from 'lucide-react';

export const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  disabled = false,
  icon: Icon,
  iconPosition = 'left',
  className = '',
  ...props
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-heading font-semibold rounded-2xl transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';

  const variants = {
    primary: 'bg-[#FFD369] hover:bg-[#F5C44B] text-[#222831] font-bold shadow-sm hover:shadow-md hover:-translate-y-0.5 focus:ring-[#FFD369]',
    secondary: 'bg-[#393E46] hover:bg-[#4E5561] text-[#EEEEEE] border border-[#4E5561] hover:-translate-y-0.5 focus:ring-[#393E46]',
    outline: 'border-2 border-[#222831] text-[#222831] bg-transparent hover:bg-[#222831] hover:text-[#FFD369] hover:-translate-y-0.5 focus:ring-[#222831]',
    'outline-yellow': 'border-2 border-[#FFD369] text-[#FFD369] bg-transparent hover:bg-[#FFD369] hover:text-[#222831] hover:-translate-y-0.5 focus:ring-[#FFD369]',
    dark: 'bg-[#222831] hover:bg-[#1a1f26] text-white shadow-card hover:shadow-card-hover hover:-translate-y-0.5 focus:ring-[#222831]',
    highlight: 'bg-[#FFD369] hover:bg-[#F5C44B] text-[#222831] font-bold shadow-card hover:shadow-card-hover hover:-translate-y-0.5 focus:ring-[#FFD369]',
    ghost: 'text-[#222831] hover:bg-[#393E46]/10 focus:ring-[#222831]',
    danger: 'bg-red-600 hover:bg-red-700 text-white focus:ring-red-600',
    sage: 'bg-[#FFD369] hover:bg-[#F5C44B] text-[#222831] font-bold focus:ring-[#FFD369]',
  };

  const sizes = {
    sm: 'text-xs px-3.5 py-1.5 gap-1.5',
    md: 'text-sm px-5 py-2.5 gap-2',
    lg: 'text-base px-6 py-3.5 gap-2.5',
    xl: 'text-lg px-8 py-4 gap-3',
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant] || variants.primary} ${sizes[size] || sizes.md} ${className}`}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <Loader2 className="w-4 h-4 animate-spin text-current" />
      ) : (
        <>
          {Icon && iconPosition === 'left' && <Icon className="w-4 h-4" />}
          {children}
          {Icon && iconPosition === 'right' && <Icon className="w-4 h-4" />}
        </>
      )}
    </button>
  );
};
