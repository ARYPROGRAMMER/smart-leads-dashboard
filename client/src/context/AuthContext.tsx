import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import * as authApi from "../api/auth.api";
import { setAuthToken } from "../api/axiosInstance";
import { User } from "../types/user.types";

const AUTH_TOKEN_KEY = "smart-leads-auth-token";
const AUTH_USER_KEY = "smart-leads-auth-user";

interface AuthContextValue {
  user: User | null;
  token: string | null;
  login: (values: { email: string; password: string }) => Promise<void>;
  register: (values: {
    name: string;
    email: string;
    password: string;
  }) => Promise<void>;
  logout: () => void;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    const storedUser = window.localStorage.getItem(AUTH_USER_KEY);
    if (!storedUser) return null;

    try {
      return JSON.parse(storedUser) as User;
    } catch {
      return null;
    }
  });
  const [token, setToken] = useState<string | null>(() =>
    window.localStorage.getItem(AUTH_TOKEN_KEY),
  );

  useEffect(() => {
    setAuthToken(token);
  }, [token]);

  useEffect(() => {
    if (!token) return;

    authApi
      .me()
      .then((currentUser) => {
        setUser(currentUser);
        window.localStorage.setItem(AUTH_USER_KEY, JSON.stringify(currentUser));
      })
      .catch(() => {
        logout();
      });
  }, [token]);

  async function login(values: { email: string; password: string }) {
    const data = await authApi.login(values);
    setUser(data.user);
    setToken(data.token);
    window.localStorage.setItem(AUTH_USER_KEY, JSON.stringify(data.user));
    window.localStorage.setItem(AUTH_TOKEN_KEY, data.token);
    setAuthToken(data.token);
  }

  async function register(values: {
    name: string;
    email: string;
    password: string;
  }) {
    const data = await authApi.register(values);
    setUser(data.user);
    setToken(data.token);
    window.localStorage.setItem(AUTH_USER_KEY, JSON.stringify(data.user));
    window.localStorage.setItem(AUTH_TOKEN_KEY, data.token);
    setAuthToken(data.token);
  }

  async function refreshUser() {
    if (!token) return;
    const currentUser = await authApi.me();
    setUser(currentUser);
    window.localStorage.setItem(AUTH_USER_KEY, JSON.stringify(currentUser));
  }

  function logout() {
    setUser(null);
    setToken(null);
    window.localStorage.removeItem(AUTH_USER_KEY);
    window.localStorage.removeItem(AUTH_TOKEN_KEY);
    setAuthToken(null);
  }

  const value = useMemo(
    () => ({ user, token, login, register, logout, refreshUser }),
    [user, token],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuthContext() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuthContext must be used within AuthProvider");
  }
  return context;
}
