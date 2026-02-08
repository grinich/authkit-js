import React, { useState } from 'react';
import { useAuth } from '../provider';
import { UserAvatar } from './UserAvatar';

interface UserButtonProps {
  showAvatar?: boolean;
  showName?: boolean;
  onSignOut?: () => void;
  className?: string;
}

export function UserButton({
  showAvatar = true,
  showName = true,
  onSignOut,
  className = '',
}: UserButtonProps) {
  const { user, signOut } = useAuth();
  const [isOpen, setIsOpen] = useState(false);

  if (!user) return null;

  const handleSignOut = () => {
    if (onSignOut) onSignOut();
    signOut();
    setIsOpen(false);
  };

  return (
    <div style={{ position: 'relative' }} className={className}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          padding: '8px 12px',
          border: '1px solid #E5E7EB',
          borderRadius: '8px',
          backgroundColor: 'white',
          cursor: 'pointer',
          fontSize: '14px',
        }}
      >
        {showAvatar && <UserAvatar user={user} size="sm" />}
        {showName && <span>{user.firstName || user.email}</span>}
      </button>

      {isOpen && (
        <>
          <div
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              zIndex: 999,
            }}
            onClick={() => setIsOpen(false)}
          />
          <div
            style={{
              position: 'absolute',
              top: 'calc(100% + 4px)',
              right: 0,
              minWidth: '200px',
              backgroundColor: 'white',
              border: '1px solid #E5E7EB',
              borderRadius: '8px',
              boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
              zIndex: 1000,
              padding: '8px 0',
            }}
          >
            <div
              style={{
                padding: '8px 16px',
                fontSize: '14px',
                color: '#6B7280',
                borderBottom: '1px solid #E5E7EB',
                marginBottom: '8px',
              }}
            >
              {user.email}
            </div>
            <button
              onClick={handleSignOut}
              style={{
                width: '100%',
                padding: '8px 16px',
                textAlign: 'left',
                border: 'none',
                background: 'none',
                cursor: 'pointer',
                fontSize: '14px',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#F3F4F6';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
              }}
            >
              Sign Out
            </button>
          </div>
        </>
      )}
    </div>
  );
}
