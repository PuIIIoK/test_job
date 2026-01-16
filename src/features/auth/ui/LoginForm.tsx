import React, { useState } from 'react';
import { Form, Input, Button, Alert } from 'antd';
import { UserOutlined, LockOutlined } from '@ant-design/icons';
import { useMutation } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { loginApi } from '../api/authApi';
import { useAuth } from '@app/providers/AuthProvider';
import { LoginCredentials } from '@shared/types';
import styled from 'styled-components';

const LoginFormWrapper = styled.div`
  max-width: 400px;
  margin: 0 auto;
  padding: 40px 20px;
`;

const FormTitle = styled.h1`
  text-align: center;
  margin-bottom: 30px;
  color: #1890ff;
`;

const StyledButton = styled(Button)`
  width: 100%;
`;

export const LoginForm: React.FC = () => {
    const navigate = useNavigate();
    const { login } = useAuth();
    const [errorMessage, setErrorMessage] = useState<string>('');

    // Mutation для логина с использованием TanStack Query
    const loginMutation = useMutation({
        mutationFn: loginApi,
        onSuccess: (data) => {
            // Успешная авторизация
            login(data.token);
            setErrorMessage('');
            navigate('/users');
        },
        onError: (error: Error) => {
            // Ошибка авторизации
            setErrorMessage(error.message);
        },
    });

    const handleSubmit = (values: LoginCredentials) => {
        setErrorMessage('');
        loginMutation.mutate(values);
    };

    return (
        <LoginFormWrapper>
            <FormTitle>Авторизация</FormTitle>

            {errorMessage && (
                <Alert
                    message="Ошибка авторизации"
                    description={errorMessage}
                    type="error"
                    showIcon
                    closable
                    onClose={() => setErrorMessage('')}
                    style={{ marginBottom: 20 }}
                />
            )}

            <Form
                name="login"
                onFinish={handleSubmit}
                autoComplete="off"
                size="large"
            >
                <Form.Item
                    name="username"
                    rules={[{ required: true, message: 'Введите логин' }]}
                >
                    <Input
                        prefix={<UserOutlined />}
                        placeholder="Логин"
                        disabled={loginMutation.isPending}
                    />
                </Form.Item>

                <Form.Item
                    name="password"
                    rules={[{ required: true, message: 'Введите пароль' }]}
                >
                    <Input.Password
                        prefix={<LockOutlined />}
                        placeholder="Пароль"
                        disabled={loginMutation.isPending}
                    />
                </Form.Item>

                <Form.Item>
                    <StyledButton
                        type="primary"
                        htmlType="submit"
                        loading={loginMutation.isPending}
                        disabled={loginMutation.isPending}
                    >
                        {loginMutation.isPending ? 'Вход...' : 'Войти'}
                    </StyledButton>
                </Form.Item>
            </Form>
        </LoginFormWrapper>
    );
};
