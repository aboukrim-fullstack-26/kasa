/**
 * @module lib/AuthContext
 * @description Contexte d'authentification React pour l'application Kasa.
 *
 * Fournit à tous les composants enfants l'accès à :
 * - `user` : l'objet utilisateur connecté (ou null)
 * - `token` : le JWT Bearer token (ou null)
 * - `login(email, password)` : connecte l'utilisateur via l'API
 * - `register(userData)` : inscrit un nouvel utilisateur
 * - `logout()` : déconnecte l'utilisateur
 * - `isAuthenticated` : booléen indiquant si un utilisateur est connecté
 *
 * Le token et les données utilisateur sont persistés dans le localStorage
 * sous les clés `kasa:token` et `kasa:user` pour maintenir la session
 * entre les rechargements de page.
 *
 * Client Component obligatoire (accès au localStorage + état React).
 */
'use client';

import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { loginUser, registerUser } from './api';

/** @type {React.Context} */
const AuthContext = createContext(null);

/** Clés localStorage pour la persistance de session */
const TOKEN_KEY = 'kasa:token';
const USER_KEY = 'kasa:user';

/**
 * Provider d'authentification – enveloppe l'application.
 * @param {{ children: React.ReactNode }} props
 * @returns {JSX.Element}
 */
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  /* Restaure la session depuis le localStorage au montage */
  useEffect(() => {
    try {
      const savedToken = localStorage.getItem(TOKEN_KEY);
      const savedUser = localStorage.getItem(USER_KEY);
      if (savedToken && savedUser) {
        setToken(savedToken);
        setUser(JSON.parse(savedUser));
      }
    } catch {
      // localStorage indisponible ou corrompu
    }
    setLoading(false);
  }, []);

  /**
   * Persiste le token et l'utilisateur dans le localStorage.
   * @param {string} newToken
   * @param {object} newUser
   */
  const saveSession = useCallback((newToken, newUser) => {
    setToken(newToken);
    setUser(newUser);
    try {
      localStorage.setItem(TOKEN_KEY, newToken);
      localStorage.setItem(USER_KEY, JSON.stringify(newUser));
    } catch {
      // localStorage non disponible (mode privé, etc.)
    }
  }, []);

  /**
   * Connecte un utilisateur via l'API.
   * @param {string} email
   * @param {string} password
   * @returns {Promise<object>} Données utilisateur
   */
  const login = useCallback(async (email, password) => {
    const data = await loginUser(email, password);
    saveSession(data.token, data.user);
    return data.user;
  }, [saveSession]);

  /**
   * Inscrit et connecte un nouvel utilisateur.
   * @param {object} userData - { name, email, password, role? }
   * @returns {Promise<object>} Données utilisateur
   */
  const register = useCallback(async (userData) => {
    const data = await registerUser(userData);
    saveSession(data.token, data.user);
    return data.user;
  }, [saveSession]);

  /**
   * Déconnecte l'utilisateur et supprime la session.
   */
  const logout = useCallback(() => {
    setToken(null);
    setUser(null);
    try {
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem(USER_KEY);
    } catch {
      // ignore
    }
  }, []);

  const value = {
    user,
    token,
    loading,
    isAuthenticated: !!user,
    login,
    register,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

/**
 * Hook pour accéder au contexte d'authentification.
 * @returns {{ user: object|null, token: string|null, isAuthenticated: boolean, login: Function, register: Function, logout: Function }}
 */
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth doit être utilisé dans un AuthProvider');
  }
  return context;
}
