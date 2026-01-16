// Получить токен из localStorage
export const getToken = (): string | null => {
    return localStorage.getItem('authToken');
};

// Установить токен в localStorage
export const setToken = (token: string): void => {
    localStorage.setItem('authToken', token);
};

// Удалить токен из localStorage
export const removeToken = (): void => {
    localStorage.removeItem('authToken');
};

// Проверить, авторизован ли пользователь
export const isAuthenticated = (): boolean => {
    return !!getToken();
};
