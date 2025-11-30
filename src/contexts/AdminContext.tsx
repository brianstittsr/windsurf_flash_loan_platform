"use client";

import { createContext, useContext, useState, useEffect } from "react";
import type { ReactNode } from "react";
import { useAccount } from "wagmi";

interface AdminContextType {
  isAdmin: boolean;
  isAuthenticated: boolean;
  login: (password: string) => Promise<boolean>;
  logout: () => void;
  checkAdminStatus: () => Promise<void>;
}

const AdminContext = createContext<AdminContextType | undefined>(undefined);

// In production, this should be stored securely and checked against the contract owner
const ADMIN_PASSWORD = process.env.NEXT_PUBLIC_ADMIN_PASSWORD || "admin123";

export function AdminProvider({ children }: { children: ReactNode }) {
  const { address } = useAccount();
  const [isAdmin, setIsAdmin] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const checkAdminStatus = async () => {
    if (!address) {
      setIsAdmin(false);
      return;
    }

    // Check if the connected wallet is the contract owner
    // In production, this should query the contract's owner() function
    try {
      // For now, we'll check against the deployer address
      // TODO: Query contract owner() function
      const deployerAddress = "0x8EbD92f05667DC60F55dd66C789F1a28A0a5ff3F";
      setIsAdmin(address.toLowerCase() === deployerAddress.toLowerCase());
    } catch (error) {
      console.error("Error checking admin status:", error);
      setIsAdmin(false);
    }
  };

  useEffect(() => {
    checkAdminStatus();
  }, [address]);

  const login = async (password: string): Promise<boolean> => {
    if (password === ADMIN_PASSWORD && isAdmin) {
      setIsAuthenticated(true);
      localStorage.setItem("adminAuth", "true");
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem("adminAuth");
  };

  // Check for existing auth on mount
  useEffect(() => {
    const authStatus = localStorage.getItem("adminAuth");
    if (authStatus === "true" && isAdmin) {
      setIsAuthenticated(true);
    }
  }, [isAdmin]);

  return (
    <AdminContext.Provider
      value={{
        isAdmin,
        isAuthenticated,
        login,
        logout,
        checkAdminStatus,
      }}
    >
      {children}
    </AdminContext.Provider>
  );
}

export function useAdmin() {
  const context = useContext(AdminContext);
  if (context === undefined) {
    throw new Error("useAdmin must be used within an AdminProvider");
  }
  return context;
}
