import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  gradient?: boolean;
  onClick?: () => void;
}

export const Card: React.FC<CardProps> = ({
  children,
  className = '',
  hover = false,
  gradient = false,
  onClick,
}) => {
  const baseStyles = 'rounded-2xl p-6 transition-all duration-200';
  const hoverStyles = hover ? 'hover:shadow-xl hover:-translate-y-1 cursor-pointer' : '';
  const gradientStyles = gradient 
    ? 'bg-gradient-to-br from-white to-slate-50 border-2 border-slate-100' 
    : 'bg-white shadow-lg';
  
  return (
    <div 
      className={`${baseStyles} ${gradientStyles} ${hoverStyles} ${className}`}
      onClick={onClick}
    >
      {children}
    </div>
  );
};
