// Общие типы для всего приложения
export interface User {
    id: string;
    name: string;
    avatar: string;
    createdAt: string;
}

export interface CreateUserDto {
    name: string;
    avatar: string;
}

export interface UpdateUserDto {
    name: string;
    avatar: string;
}

export interface LoginCredentials {
    username: string;
    password: string;
}

export interface AuthResponse {
    token: string;
}
