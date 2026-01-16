import { LoginCredentials, AuthResponse } from '@shared/types';

// Мок функция авторизации с таймаутом 2000мс
export const loginApi = (credentials: LoginCredentials): Promise<AuthResponse> => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            // Проверяем credentials
            if (credentials.username === 'admin' && credentials.password === 'admin') {
                // Успешная авторизация - возвращаем токен
                resolve({
                    token: 'mock-jwt-token-' + Date.now(),
                });
            } else {
                // Ошибка авторизации
                reject(new Error('Неверный логин или пароль'));
            }
        }, 2000);
    });
};
