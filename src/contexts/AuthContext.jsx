import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem('furniHome_user');
    if (stored) setUser(JSON.parse(stored));
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    // Demo credentials check
    if (email === 'demo@example.com' && password === 'password123') {
      const userData = { id: 'demo', email, firstName: 'Jane', lastName: 'Doe', memberSince: '2021', avatar: 'https://i.pravatar.cc/100?img=5' };
      setUser(userData);
      localStorage.setItem('furniHome_user', JSON.stringify(userData));
      return { success: true };
    }
    // Check registered users
    const users = JSON.parse(localStorage.getItem('furniHome_users') || '[]');
    const found = users.find(u => u.email === email && u.password === password);
    if (found) {
      const { password: _, ...userData } = found;
      setUser(userData);
      localStorage.setItem('furniHome_user', JSON.stringify(userData));
      return { success: true };
    }
    return { success: false, error: 'Invalid email or password' };
  };

  const register = async (data) => {
    const users = JSON.parse(localStorage.getItem('furniHome_users') || '[]');
    if (users.find(u => u.email === data.email)) {
      return { success: false, error: 'Email already registered' };
    }
    const newUser = { id: Date.now().toString(), ...data, memberSince: new Date().getFullYear().toString(), avatar: `https://i.pravatar.cc/100?u=${Date.now()}` };
    users.push(newUser);
    localStorage.setItem('furniHome_users', JSON.stringify(users));
    const { password: _, ...userData } = newUser;
    setUser(userData);
    localStorage.setItem('furniHome_user', JSON.stringify(userData));
    return { success: true };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('furniHome_user');
  };

  const value = { user, loading, login, register, logout, isAuthenticated: !!user };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
