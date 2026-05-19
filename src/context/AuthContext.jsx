import React, { createContext, useState, useContext, useEffect } from 'react';
import toast from 'react-hot-toast';

const AuthContext = createContext();

export const useAuth = () => {
  return useContext(AuthContext);
};

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Load user from local storage on mount
  useEffect(() => {
    const userStr = localStorage.getItem('currentUser');
    if (userStr) {
      try {
        setCurrentUser(JSON.parse(userStr));
      } catch (e) {
        console.error("Failed to parse user");
      }
    }
    setLoading(false);
  }, []);

  const register = async (name, email, password, role) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const users = JSON.parse(localStorage.getItem('users')) || [];
        
        // Check for duplicate email
        const existingUser = users.find(u => u.email === email);
        if (existingUser) {
          reject(new Error("Email is already in use. Please try another one."));
          return;
        }

        const newUser = {
          id: Date.now().toString(),
          name,
          email,
          password, // In a real app, never store plain text passwords
          role
        };

        // Save to local storage
        localStorage.setItem('users', JSON.stringify([...users, newUser]));
        
        resolve(newUser);
      }, 1000);
    });
  };

  const login = async (email, password) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const users = JSON.parse(localStorage.getItem('users')) || [];
        const user = users.find(u => u.email === email && u.password === password);

        if (user) {
          // Store safe user object
          const safeUser = { id: user.id, name: user.name, email: user.email, role: user.role };
          setCurrentUser(safeUser);
          localStorage.setItem('currentUser', JSON.stringify(safeUser));
          resolve(safeUser);
        } else {
          reject(new Error("Invalid email or password"));
        }
      }, 1000);
    });
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem('currentUser');
    toast.success("Successfully logged out");
  };

  const value = {
    currentUser,
    register,
    login,
    logout,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
