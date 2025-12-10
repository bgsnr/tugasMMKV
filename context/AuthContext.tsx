import { auth } from '@/firebaseConfig';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
    updateProfile,
    User
} from 'firebase/auth';
import React, { createContext, useContext, useEffect, useState } from 'react';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  register: (email: string, password: string, displayName: string) => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  isAuthenticated: boolean;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  // Check if user is already logged in (from AsyncStorage or Firebase auth state)
  useEffect(() => {
    const checkAuthState = async () => {
      try {
        console.log('[Auth] Checking auth state...');
        const savedUser = await AsyncStorage.getItem('user');
        console.log('[Auth] Saved user from storage:', savedUser ? 'Found' : 'Not found');
        if (savedUser) {
          const parsedUser = JSON.parse(savedUser);
          console.log('[Auth] Setting user:', parsedUser.email);
          setUser(parsedUser);
        } else {
          console.log('[Auth] No saved user found');
        }
        setLoading(false);
        console.log('[Auth] Auth check complete');
      } catch (error) {
        console.error('[Auth] Error checking auth state:', error);
        setLoading(false);
      }
    };

    checkAuthState();
  }, []);

  const register = async (email: string, password: string, displayName: string) => {
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const newUser = userCredential.user;

      // Update profile with display name
      await updateProfile(newUser, { displayName });

      // Save user info to AsyncStorage
      const userData = {
        uid: newUser.uid,
        email: newUser.email,
        displayName: displayName,
        photoURL: newUser.photoURL,
      };

      await AsyncStorage.setItem('user', JSON.stringify(userData));
      setUser(newUser);
    } catch (error) {
      throw error;
    }
  };

  const login = async (email: string, password: string) => {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const loggedInUser = userCredential.user;

      // Save user info to AsyncStorage
      const userData = {
        uid: loggedInUser.uid,
        email: loggedInUser.email,
        displayName: loggedInUser.displayName,
        photoURL: loggedInUser.photoURL,
      };

      await AsyncStorage.setItem('user', JSON.stringify(userData));
      setUser(loggedInUser);
    } catch (error) {
      throw error;
    }
  };

  const logout = async () => {
    try {
      await signOut(auth);
      await AsyncStorage.removeItem('user');
      setUser(null);
    } catch (error) {
      throw error;
    }
  };

  const value: AuthContextType = {
    user,
    loading,
    register,
    login,
    logout,
    isAuthenticated: !!user,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
