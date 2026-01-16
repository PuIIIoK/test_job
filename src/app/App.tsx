import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ConfigProvider } from 'antd';
import ruRU from 'antd/locale/ru_RU';
import { AuthProvider } from './providers/AuthProvider';
import { ProtectedRoute, PublicRoute } from './routes/ProtectedRoute';
import { LoginPage } from '@pages/login';
import { UsersPage } from '@pages/users';
import { NotFoundPage } from '@pages/not-found';
import { createGlobalStyle } from 'styled-components';

// Глобальные стили
const GlobalStyle = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  body {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
      'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
      sans-serif;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }
`;

// Создаем QueryClient для TanStack Query
const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            refetchOnWindowFocus: false,
            retry: 1,
        },
    },
});

const App: React.FC = () => {
    return (
        <QueryClientProvider client={queryClient}>
            <ConfigProvider locale={ruRU}>
                <AuthProvider>
                    <GlobalStyle />
                    <BrowserRouter>
                        <Routes>
                            {/* Публичные маршруты */}
                            <Route element={<PublicRoute />}>
                                <Route path="/login" element={<LoginPage />} />
                            </Route>

                            {/* Защищенные маршруты */}
                            <Route element={<ProtectedRoute />}>
                                <Route path="/users" element={<UsersPage />} />
                            </Route>

                            {/* Редирект с главной на users */}
                            <Route path="/" element={<Navigate to="/users" replace />} />

                            {/* 404 страница */}
                            <Route path="*" element={<NotFoundPage />} />
                        </Routes>
                    </BrowserRouter>
                </AuthProvider>
            </ConfigProvider>
        </QueryClientProvider>
    );
};

export default App;
