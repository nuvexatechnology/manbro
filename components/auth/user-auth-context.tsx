"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { usePathname, useRouter } from "next/navigation";

export interface User {
  id: string;
  name: string;
  phone: string;
  email: string;
}

interface UserAuthContextType {
  user: User | null;
  isLoading: boolean;
  isAuthModalOpen: boolean;
  authModalMode: "login" | "register";
  openLoginModal: () => void;
  openRegisterModal: () => void;
  closeAuthModal: () => void;
  switchAuthMode: (mode: "login" | "register") => void;
  login: (data: { mobileNumber: string; password: string }) => Promise<{ success: boolean; error?: string }>;
  register: (data: { name: string; mobileNumber: string; password: string; confirmPassword: string }) => Promise<{ success: boolean; error?: string }>;
  logout: () => Promise<void>;
  refreshSession: () => Promise<void>;
}

const UserAuthContext = createContext<UserAuthContextType | undefined>(undefined);

export function UserAuthProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<"login" | "register">("login");

  const refreshSession = useCallback(async () => {
    // Skip user session refresh on admin routes
    if (pathname && pathname.startsWith("/admin")) {
      setIsLoading(false);
      return;
    }
    try {
      const res = await fetch("/api/auth/session", {
        cache: "no-store",
        credentials: "same-origin",
      });
      const data = await res.json();
      if (res.ok && data.authenticated && data.user) {
        setUser(data.user);
      } else {
        setUser(null);
      }
    } catch {
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  }, [pathname]);

  useEffect(() => {
    void refreshSession();
  }, [refreshSession]);

  const openLoginModal = useCallback(() => {
    setIsAuthModalOpen(false);
    const redirect =
      pathname && !["/login", "/register"].includes(pathname)
        ? `?redirect=${encodeURIComponent(pathname)}`
        : "";
    router.push(`/login${redirect}`);
  }, [pathname, router]);

  const openRegisterModal = useCallback(() => {
    setIsAuthModalOpen(false);
    const redirect =
      pathname && !["/login", "/register"].includes(pathname)
        ? `?redirect=${encodeURIComponent(pathname)}`
        : "";
    router.push(`/register${redirect}`);
  }, [pathname, router]);

  const closeAuthModal = useCallback(() => {
    setIsAuthModalOpen(false);
  }, []);

  const switchAuthMode = useCallback((mode: "login" | "register") => {
    setAuthModalMode(mode);
  }, []);

  const login = async (formData: { mobileNumber: string; password: string }) => {
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        credentials: "same-origin",
        headers: {
          "Content-Type": "application/json",
          "Bypass-Tunnel-Reminder": "true",
        },
        body: JSON.stringify(formData),
      });

      let data: any = {};
      try {
        data = await res.json();
      } catch {
        return {
          success: false,
          error: "Server returned a non-JSON response. Please verify your server connection.",
        };
      }

      if (res.ok && data.success) {
        setUser(data.user);
        setIsAuthModalOpen(false);
        return { success: true };
      }
      return { success: false, error: data.error || "Login failed. Please check credentials." };
    } catch (err: any) {
      console.error("Login request failed:", err);
      return {
        success: false,
        error: "Cannot connect to server. Please verify 'npm run dev' is running in your terminal.",
      };
    }
  };

  const register = async (formData: { name: string; mobileNumber: string; password: string; confirmPassword: string }) => {
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        credentials: "same-origin",
        headers: {
          "Content-Type": "application/json",
          "Bypass-Tunnel-Reminder": "true",
        },
        body: JSON.stringify(formData),
      });

      let data: any = {};
      try {
        data = await res.json();
      } catch {
        return {
          success: false,
          error: "Server returned a non-JSON response. Please verify your server connection.",
        };
      }

      if (res.ok && data.success) {
        if (data.user) {
          setUser(data.user);
        }
        setIsAuthModalOpen(false);
        return { success: true };
      }
      return { success: false, error: data.error || "Registration failed. Please try again." };
    } catch (err: any) {
      console.error("Registration request failed:", err);
      return {
        success: false,
        error: "Cannot connect to server. Please verify 'npm run dev' is running in your terminal.",
      };
    }
  };

  const logout = async () => {
    try {
      await fetch("/api/auth/logout", {
        method: "POST",
        credentials: "same-origin",
      });
    } catch {
      // Ignore
    } finally {
      setUser(null);
    }
  };

  return (
    <UserAuthContext.Provider
      value={{
        user,
        isLoading,
        isAuthModalOpen,
        authModalMode,
        openLoginModal,
        openRegisterModal,
        closeAuthModal,
        switchAuthMode,
        login,
        register,
        logout,
        refreshSession,
      }}
    >
      {children}
    </UserAuthContext.Provider>
  );
}

export function useUserAuth() {
  const context = useContext(UserAuthContext);
  if (!context) {
    throw new Error("useUserAuth must be used within a UserAuthProvider");
  }
  return context;
}
