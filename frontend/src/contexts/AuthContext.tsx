import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

// Update the User interface to include role
interface User {
  id: number;
  name: string;
  email: string;
  role: 'admin' | 'ticket'; // Add role field
  email_verified_at?: string;
  created_at: string;
  updated_at: string;
}

interface Session {
  user: User;
  token: string;
  expires_at: string;
}

// Update AuthContextType to include hasPermission
interface AuthContextType {
  user: User | null;
  session: Session | null;
  loading: boolean;
  signUp: (name: string, email: string, password: string, password_confirmation: string) => Promise<{ error: any }>;
  signIn: (email: string, password: string) => Promise<{ error: any }>;
  signOut: () => Promise<{ error: any }>;
  hasPermission: (requiredRole?: 'admin' | 'ticket') => boolean; // Add this
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

const API_BASE_URL = import.meta.env.VITE_API_URL || 'https://backend.nordsafe-ehs.com/api';

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  // Add the hasPermission function
  const hasPermission = (requiredRole?: 'admin' | 'ticket'): boolean => {
    if (!user) return false;
    
    // If no specific role required, allow access (for public routes)
    if (!requiredRole) return true;
    
    // Admin has access to everything
    if (user.role === 'admin') return true;
    
    // Check if user role matches required role
    return user.role === requiredRole;
  };

  // Helper function to make authenticated requests
  const authFetch = async (url: string, options: RequestInit = {}) => {
    const token = localStorage.getItem('auth_token');
    const headers = {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
      ...options.headers,
    };

    if (token) {
      (headers as any)['Authorization'] = `Bearer ${token}`;
    }

    return fetch(`${API_BASE_URL}${url}`, {
      ...options,
      headers,
    });
  };

  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem('auth_token');
      if (token) {
        try {
          const response = await authFetch('/user');
          if (response.ok) {
            const userData = await response.json();
            setUser(userData);
            setSession({
              user: userData,
              token: token,
              expires_at: localStorage.getItem('token_expires_at') || '',
            });
          } else {
            localStorage.removeItem('auth_token');
            localStorage.removeItem('token_expires_at');
          }
        } catch (error) {
          console.error('Auth check failed:', error);
          localStorage.removeItem('auth_token');
          localStorage.removeItem('token_expires_at');
        }
      }
      setLoading(false);
    };

    checkAuth();
  }, []);

  const signUp = async (name: string, email: string, password: string, password_confirmation: string) => {
    try {
      const response = await fetch(`${API_BASE_URL}/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({
          name,
          email,
          password,
          password_confirmation,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        const { user, token } = data;
        localStorage.setItem('auth_token', token);
        setUser(user);
        setSession({
          user,
          token,
          expires_at: data.expires_at || '',
        });
        return { error: null };
      } else {
        return { error: data.message || data.errors || 'Registration failed' };
      }
    } catch (error) {
      return { error: error instanceof Error ? error.message : 'Network error' };
    }
  };

  const signIn = async (email: string, password: string) => {
    try {
      const response = await fetch(`${API_BASE_URL}/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });

      const data = await response.json();

      console.log('Login response:', {
        status: response.status,
        data: data,
        ok: response.ok
      });

      if (response.ok) {
        const { user, token } = data;
        localStorage.setItem('auth_token', token);
        if (data.expires_at) {
          localStorage.setItem('token_expires_at', data.expires_at);
        }
        setUser(user);
        setSession({
          user,
          token,
          expires_at: data.expires_at || '',
        });
        return { error: null };
      } else {
        console.log('Validation errors:', data.errors);
        return { error: data.message || data.errors || 'Invalid credentials' };
      }
    } catch (error) {
      console.log('Network error:', error);
      return { error: error instanceof Error ? error.message : 'Network error' };
    }
  };

  const signOut = async () => {
    try {
      await authFetch('/logout', { method: 'POST' });
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      localStorage.removeItem('auth_token');
      localStorage.removeItem('token_expires_at');
      setUser(null);
      setSession(null);
    }
    return { error: null };
  };

  const value = {
    user,
    session,
    loading,
    signUp,
    signIn,
    signOut,
    hasPermission, // Add this to the context value
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};