import React from 'react';
import { useAuth } from '../provider';

interface SignOutButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
}

export function SignOutButton({
  children = 'Sign Out',
  variant = 'default',
  size = 'md',
  onClick,
  className = '',
  ...props
}: SignOutButtonProps) {
  const { signOut } = useAuth();

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (onClick) onClick(e);
    if (!e.defaultPrevented) {
      signOut();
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
