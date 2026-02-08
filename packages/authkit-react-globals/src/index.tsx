import React from 'react';
import ReactDOM from 'react-dom';
import { AuthKitProvider, useAuth } from './provider';
import { SignInButton } from './components/SignInButton';
import { SignUpButton } from './components/SignUpButton';
import { SignOutButton } from './components/SignOutButton';
import { UserButton } from './components/UserButton';
import { UserAvatar } from './components/UserAvatar';

// Expose to global scope for CDN usage
if (typeof window !== 'undefined') {
  (window as any).AuthKitReact = {
    React,
    ReactDOM,
    AuthKitProvider,
    useAuth,
    SignInButton,
    SignUpButton,
    SignOutButton,
    UserButton,
    UserAvatar,
  };
}

// Also expose as ES module for bundlers
export {
  AuthKitProvider,
  useAuth,
  SignInButton,
  SignUpButton,
  SignOutButton,
  UserButton,
  UserAvatar,
};
