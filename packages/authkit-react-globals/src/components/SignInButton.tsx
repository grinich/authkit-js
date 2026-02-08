import React from 'react';
import { useAuth } from '../provider';

interface SignInButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
}

export function SignInButton({
  children = 'Sign In',
  variant = 'default',
  size = 'md',
  onClick,
  className = '',
  ...props
}: SignInButtonProps) {
  const { signIn } = useAuth();

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (onClick) onClick(e);
    if (!e.defaultPrevented) {
      signIn();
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
