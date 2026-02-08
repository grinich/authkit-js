import React from 'react';
import { useAuth } from '../provider';

interface SignUpButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
}

export function SignUpButton({
  children = 'Sign Up',
  variant = 'default',
  size = 'md',
  onClick,
  className = '',
  ...props
}: SignUpButtonProps) {
  const { signUp } = useAuth();

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (onClick) onClick(e);
    if (!e.defaultPrevented) {
      signUp();
    }
  };

  return (
    <button
      onClick={handleClick}
      className={`authkit-btn authkit-btn-${variant} authkit-btn-${size} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
