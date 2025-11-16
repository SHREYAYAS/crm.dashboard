// context/AuthContext.js
import { createContext, useContext, useEffect, useState } from 'react';
import { useRouter } from 'next/router';

const AuthContext = createContext(undefined);

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const router = useRouter();

  // Helper: safe access to localStorage
  const readUsers = () => {
    if (typeof window === 'undefined') return [];
    try {
      return JSON.parse(localStorage.getItem('mock_users') || '[]');
    } catch (e) {
      return [];
    }
  };

  const writeUsers = (users) => {
    if (typeof window === 'undefined') return;
    localStorage.setItem('mock_users', JSON.stringify(users));
  };

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const stored = localStorage.getItem('mock_current_user');
    if (stored) {
      try {
        const u = JSON.parse(stored);
        setCurrentUser(u);
        setIsAuthenticated(true);
      } catch (e) {
        // ignore
      }
    }
  }, []);

  // Mock signup: stores a user in localStorage and auto-login
  const signup = (email, password) => {
    if (typeof window === 'undefined') return;
    const users = readUsers();
    if (users.find((u) => u.email === email)) {
      alert('An account with that email already exists');
      return false;
    }
    const newUser = { email, password };
    users.push(newUser);
    writeUsers(users);
    localStorage.setItem('mock_current_user', JSON.stringify({ email }));
    setCurrentUser({ email });
    setIsAuthenticated(true);
    router.push('/');
    return true;
  };

  // Mock login – checks localStorage users or falls back to default demo account
  const login = (email, password) => {
    if (typeof window === 'undefined') return false;
    const users = readUsers();
    const found = users.find((u) => u.email === email && u.password === password);
    if (found || (email === 'admin@test.com' && password === 'password')) {
      localStorage.setItem('mock_current_user', JSON.stringify({ email }));
      setCurrentUser({ email });
      setIsAuthenticated(true);
      router.push('/');
      return true;
    }
    alert('Wrong email or password');
    return false;
  };

  const logout = () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('mock_current_user');
    }
    setCurrentUser(null);
    setIsAuthenticated(false);
    router.push('/login');
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, currentUser, signup, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
