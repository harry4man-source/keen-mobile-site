import React from 'react';
import { hasClerkAuth } from './auth';

let ClerkProvider: any;
let SignedIn: any;
let SignedOut: any;
let SignInButton: any;
let SignUpButton: any;
let SignOutButton: any;
let UserButton: any;
let RedirectToSignIn: any;
let UserProfile: any;
let useUser: any;
let useAuth: any;

if (hasClerkAuth) {
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const clerk = require('@clerk/clerk-react');
  ClerkProvider = clerk.ClerkProvider;
  SignedIn = clerk.SignedIn;
  SignedOut = clerk.SignedOut;
  SignInButton = clerk.SignInButton;
  SignUpButton = clerk.SignUpButton;
  SignOutButton = clerk.SignOutButton;
  UserButton = clerk.UserButton;
  RedirectToSignIn = clerk.RedirectToSignIn;
  UserProfile = clerk.UserProfile;
  useUser = clerk.useUser;
  useAuth = clerk.useAuth;
} else {
  ClerkProvider = ({ children }: { children?: React.ReactNode }) => <>{children}</>;
  SignedIn = ({ children }: { children?: React.ReactNode }) => null;
  SignedOut = ({ children }: { children?: React.ReactNode }) => <>{children}</>;
  SignInButton = ({ children }: { children?: React.ReactNode }) => <>{children}</>;
  SignUpButton = ({ children }: { children?: React.ReactNode }) => <>{children}</>;
  SignOutButton = ({ children }: { children?: React.ReactNode }) => <>{children}</>;
  UserButton = (_props: any) => <button type="button" className="button button-secondary site-auth-button">Sign in</button>;
  RedirectToSignIn = () => null;
  UserProfile = () => null;
  useUser = () => ({ isLoaded: true, user: null });
  useAuth = () => ({ isSignedIn: false, async getToken() { return null; } });
}

export {
  ClerkProvider,
  SignedIn,
  SignedOut,
  SignInButton,
  SignUpButton,
  SignOutButton,
  UserButton,
  RedirectToSignIn,
  UserProfile,
  useUser,
  useAuth,
};

export default undefined;
