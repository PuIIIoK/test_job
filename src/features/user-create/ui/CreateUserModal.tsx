import React from 'react';
import { Modal, Form, Input, Button, message } from 'antd';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createUser } from '@entities/user/api/userApi';
import { validationMessages } from '@shared/lib/validation';

interface CreateUserModalProps {
    visible: boolean;
    onCancel: () => void;
}

export const CreateUserModal: React.FC<CreateUserModalProps> = ({ visible, onCancel }) => {
    const [form] = Form.useForm();
    const queryClient = useQueryClient();

    // Mutation для создания пользователя
    const createMutation = useMutation({
        mutationFn: createUser,
        onSuccess: () => {
            message.success('Пользователь успешно создан');
            // Обновляем список пользователей
            queryClient.invalidateQueries({ queryKey: ['users'] });
            form.resetFields();
            onCancel();
        },
        onError: (error: Error) => {
            message.error(`Ошибка при создании: ${error.message}`);
        },
    });

    const handleSubmit = async () => {
        try {
            const values = await form.validateFields();
            createMutation.mutate(values);
        } catch (error) {
            // Ошибки валидации
        }
    };

    const handleCancel = () => {
        if (!createMutation.isPending) {
            form.resetFields();
            onCancel();
        }
    };

    return (
        <Modal
            title="Создать пользователя"
            open={visible}
            onCancel={handleCancel}
            closable={!createMutation.isPending}
            maskClosable={!createMutation.isPending}
            footer={[
                <Button
                    key="cancel"
                    onClick={handleCancel}
                    disabled={createMutation.isPending}
                >
                    Отмена
                </Button>,
                <Button
                    key="submit"
                    type="primary"
                    loading={createMutation.isPending}
                    onClick={handleSubmit}
                    disabled={createMutation.isPending}
                >
                    Создать
                </Button>,
            ]}
        >
            <Form
                form={form}
                layout="vertical"
                disabled={createMutation.isPending}
            >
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
