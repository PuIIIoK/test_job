import dayjs from 'dayjs';

// Форматирование даты в формат DD.MM.YYYY
export const formatDate = (date: string): string => {
    return dayjs(date).format('DD.MM.YYYY');
};
