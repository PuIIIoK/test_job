import React, { useEffect } from 'react';
import { Modal, Form, Input, Button, message } from 'antd';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { updateUser } from '@entities/user/api/userApi';
import { User, UpdateUserDto } from '@shared/types';
import { validationMessages } from '@shared/lib/validation';

interface EditUserModalProps {
    visible: boolean;
    user: User | null;
    onCancel: () => void;
}

export const EditUserModal: React.FC<EditUserModalProps> = ({ visible, user, onCancel }) => {
    const [form] = Form.useForm();
    const queryClient = useQueryClient();

    // Заполняем форму данными пользователя при открытии
    useEffect(() => {
        if (user) {
            form.setFieldsValue({
                id: user.id,
                name: user.name,
                avatar: user.avatar,
            });
        }
    }, [user, form]);

    // Mutation для обновления пользователя
    const updateMutation = useMutation({
        mutationFn: ({ id, data }: { id: string; data: UpdateUserDto }) => updateUser(id, data),
        onSuccess: () => {
            message.success('Пользователь успешно обновлен');
            // Обновляем список пользователей
            queryClient.invalidateQueries({ queryKey: ['users'] });
            form.resetFields();
            onCancel();
        },
        onError: (error: Error) => {
            message.error(`Ошибка при обновлении: ${error.message}`);
        },
    });

    const handleSubmit = async () => {
        if (!user) return;

        try {
            const values = await form.validateFields();
            updateMutation.mutate({
                id: user.id,
                data: {
                    name: values.name,
                    avatar: values.avatar,
                },
            });
        } catch (error) {
            // Ошибки валидации
        }
    };

    const handleCancel = () => {
        if (!updateMutation.isPending) {
            form.resetFields();
            onCancel();
        }
    };

    return (
        <Modal
            title="Редактировать пользователя"
            open={visible}
            onCancel={handleCancel}
            closable={!updateMutation.isPending}
            maskClosable={!updateMutation.isPending}
            footer={[
                <Button
                    key="cancel"
                    onClick={handleCancel}
                    disabled={updateMutation.isPending}
                >
                    Отмена
                </Button>,
                <Button
                    key="submit"
                    type="primary"
                    loading={updateMutation.isPending}
                    onClick={handleSubmit}
                    disabled={updateMutation.isPending}
                >
                    Сохранить
                </Button>,
            ]}
        >
            <Form
                form={form}
                layout="vertical"
                disabled={updateMutation.isPending}
            >
                <Form.Item
                    name="id"
                    label="ID"
                >
                    <Input disabled />
                </Form.Item>

                <Form.Item
                    name="name"
                    label="Имя"
                    rules={[
                        { required: true, message: validationMessages.required },
                        { whitespace: true, message: validationMessages.required },
                    ]}
                >
                    <Input placeholder="Введите имя пользователя" />
                </Form.Item>

                <Form.Item
                    name="avatar"
                    label="Avatar URL"
                    rules={[
                        { required: true, message: validationMessages.required },
                        { type: 'url', message: validationMessages.invalidUrl },
                    ]}
                >
                    <Input placeholder="https://example.com/avatar.jpg" />
                </Form.Item>
            </Form>
        </Modal>
    );
};
