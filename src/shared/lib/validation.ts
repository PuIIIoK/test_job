// Валидация пустых полей
export const validateRequired = (value: string): boolean => {
    return value.trim().length > 0;
};

// Валидация URL
export const validateUrl = (value: string): boolean => {
    try {
        new URL(value);
        return true;
    } catch {
        return false;
    }
};

// Сообщения об ошибках валидации
export const validationMessages = {
    required: 'Это поле обязательно для заполнения',
    invalidUrl: 'Введите корректный URL',
};
