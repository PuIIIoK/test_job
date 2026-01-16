import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '@app/providers/AuthProvider';

// Компонент для защиты приватных маршрутов
export const ProtectedRoute: React.FC = () => {
    const { isAuthenticated } = useAuth();

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    return <Outlet />;
};

// Компонент для публичных маршрутов (например, логин)
// Если пользователь авторизован - редирект на /users
export const PublicRoute: React.FC = () => {
    const { isAuthenticated } = useAuth();

    if (isAuthenticated) {
        return <Navigate to="/users" replace />;
    }

    return <Outlet />;
};
