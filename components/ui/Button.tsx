
import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
}

const Button: React.FC<ButtonProps> = ({ children, variant = 'primary', size = 'md', className = '', ...props }) => {
  const baseStyles = 'inline-flex items-center justify-center rounded-md font-semibold focus:outline-none focus:ring-2 focus:ring-offset-2 transition-colors duration-200 min-h-[44px] touch-manipulation';

  const variantStyles = {
    primary: 'bg-brand-primary text-white hover:bg-brand-secondary focus:ring-brand-primary active:bg-brand-primary/90',
    secondary: 'bg-slate-200 text-slate-800 hover:bg-slate-300 focus:ring-slate-400 active:bg-slate-200/90',
    outline: 'bg-transparent border border-brand-primary text-brand-primary hover:bg-brand-light focus:ring-brand-primary active:bg-brand-primary/10',
  };

  const sizeStyles = {
    sm: 'px-3 py-2 text-xs min-h-[44px]',
    md: 'px-4 py-3 text-sm min-h-[48px]',
    lg: 'px-6 py-4 text-base min-h-[52px]',
  };

  return (
    <button
      className={`${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
