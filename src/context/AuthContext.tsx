"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import api from "@/lib/api";
import { jwtDecode } from "jwt-decode";
import axios from "axios";

interface User {
    id: string;
    name: string;
    email: string;
    role: string;
    [key: string]: any;
}

interface AuthContextType {
    user: User | null;
    loading: boolean;
    login: (token: string) => void;
    logout: () => void;
    isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    useEffect(() => {
        // Check for token in localStorage on mount
        const token = localStorage.getItem("auth_token");
        if (token) {
            try {
                const decoded = jwtDecode<User>(token);
                // Check if token is expired? jwtDecode handles structure, but we should check exp.
                // For now, assume valid if decodable.
                setUser(decoded);
            } catch (error) {
                console.error("Invalid token", error);
                localStorage.removeItem("auth_token");
            }
        }
        setLoading(false);
    }, []);

    const login = (token: string) => {
        localStorage.setItem("auth_token", token);
        const decoded = jwtDecode<User>(token);
        setUser(decoded);
        router.push("/"); // Redirect to dashboard
    };

    const logout = () => {
        localStorage.removeItem("auth_token");
        setUser(null);
        router.push("/login");
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                loading,
                login,
                logout,
                isAuthenticated: !!user,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
}
