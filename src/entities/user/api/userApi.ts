import apiClient from '@shared/api/client';
import { User, CreateUserDto, UpdateUserDto } from '@shared/types';

// Получить всех пользователей
export const fetchUsers = async (): Promise<User[]> => {
    const response = await apiClient.get<User[]>('/users');
    return response.data;
};

// Создать пользователя
export const createUser = async (data: CreateUserDto): Promise<User> => {
    const response = await apiClient.post<User>('/users', data);
    return response.data;
};

// Обновить пользователя
export const updateUser = async (id: string, data: UpdateUserDto): Promise<User> => {
    const response = await apiClient.put<User>(`/users/${id}`, data);
    return response.data;
};

// Удалить пользователя (на случай если понадобится)
export const deleteUser = async (id: string): Promise<void> => {
    await apiClient.delete(`/users/${id}`);
};
