import React from 'react';
import type { AuthKitUser } from '../provider';

interface UserAvatarProps {
  user: AuthKitUser;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

function isValidImageUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function UserAvatar({ user, size = 'md', className = '' }: UserAvatarProps) {
  const sizeMap = {
    sm: '32px',
    md: '40px',
    lg: '48px',
  };

  const styles: React.CSSProperties = {
    width: sizeMap[size],
    height: sizeMap[size],
    borderRadius: '50%',
    objectFit: 'cover',
    backgroundColor: '#E5E7EB',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: size === 'sm' ? '14px' : size === 'md' ? '16px' : '20px',
    fontWeight: 600,
    color: '#374151',
  };

  if (user.profilePictureUrl && isValidImageUrl(user.profilePictureUrl)) {
    return (
      <img
        src={user.profilePictureUrl}
        alt={user.firstName || user.email || 'User'}
        style={styles}
        className={className}
      />
    );
  }

  const initials = user.firstName
    ? user.firstName[0].toUpperCase() + (user.lastName?.[0]?.toUpperCase() || '')
    : user.email?.[0]?.toUpperCase() || '?';

  return (
    <div style={styles} className={className}>
      {initials}
    </div>
  );
}
