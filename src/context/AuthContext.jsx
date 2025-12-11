// TEMPORARY AuthContext.jsx - Works without Firebase
import React, { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('bumi_user');
    return saved ? JSON.parse(saved) : null;
  });

  // Simple localStorage auth
  const register = async (userData) => {
    const newUser = {
      uid: 'user-' + Date.now(),
      email: userData.email,
      name: userData.firstName || userData.name || 'User',
      role: 'user',
      avatar: 'U'
    };
    
    localStorage.setItem('bumi_user', JSON.stringify(newUser));
    setUser(newUser);
    
    return { success: true, user: newUser };
  };

  const login = async (email, password) => {
    // Create fake user
    const fakeUser = {
      uid: 'user-' + Date.now(),
      email: email,
      name: email.split('@')[0],
      role: 'user',
      avatar: email.charAt(0).toUpperCase()
    };
    
    localStorage.setItem('bumi_user', JSON.stringify(fakeUser));
    setUser(fakeUser);
    
    return { success: true, user: fakeUser };
  };

  const logout = () => {
    localStorage.removeItem('bumi_user');
    setUser(null);
  };

  const value = {
    user,
    login,
    logout,
    register,
    updateProfile: async () => ({ success: true }),
    loading: false
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};