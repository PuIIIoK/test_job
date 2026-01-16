import React, { createContext, useContext, useState, useEffect } from 'react';
import { getToken, setToken as saveToken, removeToken, isAuthenticated as checkAuth } from '@shared/lib/auth';

interface AuthContextType {
    isAuthenticated: boolean;
    token: string | null;
    login: (token: string) => void;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [token, setTokenState] = useState<string | null>(getToken());
    const [isAuthenticated, setIsAuthenticated] = useState<boolean>(checkAuth());

    useEffect(() => {
        // Проверяем авторизацию при монтировании
        setIsAuthenticated(checkAuth());
    }, []);

    const login = (newToken: string) => {
        saveToken(newToken);
        setTokenState(newToken);
        setIsAuthenticated(true);
    };

    const logout = () => {
        removeToken();
        setTokenState(null);
        setIsAuthenticated(false);
    };

    return (
        <AuthContext.Provider value={{ isAuthenticated, token, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
