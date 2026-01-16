import React, { useState } from 'react';
import { Button, Spin, Alert, Row, Col } from 'antd';
import { PlusOutlined, LogoutOutlined } from '@ant-design/icons';
import { useQuery } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { fetchUsers } from '@entities/user/api/userApi';
import { UserCard } from '@entities/user/ui/UserCard';
import { CreateUserModal } from '@features/user-create/ui/CreateUserModal';
import { EditUserModal } from '@features/user-edit/ui/EditUserModal';
import { useAuth } from '@app/providers/AuthProvider';
import { User } from '@shared/types';
import styled from 'styled-components';

const UsersPageWrapper = styled.div`
  min-height: 100vh;
  background: #f0f2f5;
  padding: 24px;
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  padding: 20px;
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
`;

const Title = styled.h1`
  margin: 0;
  color: #1890ff;
`;

const Actions = styled.div`
  display: flex;
  gap: 12px;
`;

const LoadingWrapper = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 400px;
`;

export const UsersPage: React.FC = () => {
    const navigate = useNavigate();
    const { logout } = useAuth();
    const [createModalVisible, setCreateModalVisible] = useState(false);
    const [editModalVisible, setEditModalVisible] = useState(false);
    const [selectedUser, setSelectedUser] = useState<User | null>(null);

    // Получаем пользователей с TanStack Query
    const { data: users, isLoading, error } = useQuery({
        queryKey: ['users'],
        queryFn: fetchUsers,
    });

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const handleUserClick = (user: User) => {
        setSelectedUser(user);
        setEditModalVisible(true);
    };

    const handleEditModalClose = () => {
        setEditModalVisible(false);
        setSelectedUser(null);
    };

    return (
        <UsersPageWrapper>
            <Header>
                <Title>База пользователей</Title>
                <Actions>
                    <Button
                        type="primary"
                        icon={<PlusOutlined />}
                        onClick={() => setCreateModalVisible(true)}
                    >
                        Создать пользователя
                    </Button>
                    <Button
                        danger
                        icon={<LogoutOutlined />}
                        onClick={handleLogout}
                    >
                        Выход
                    </Button>
                </Actions>
            </Header>

            {isLoading && (
                <LoadingWrapper>
                    <Spin size="large" tip="Загрузка пользователей..." />
                </LoadingWrapper>
            )}

            {error && (
                <Alert
                    message="Ошибка загрузки"
                    description={(error as Error).message}
                    type="error"
                    showIcon
                />
            )}

            {users && (
                <Row gutter={[16, 16]}>
                    {users.map((user) => (
                        <Col key={user.id} xs={24} sm={12} md={8} lg={6}>
                            <UserCard user={user} onClick={handleUserClick} />
                        </Col>
                    ))}
                </Row>
            )}

            <CreateUserModal
                visible={createModalVisible}
                onCancel={() => setCreateModalVisible(false)}
            />

            <EditUserModal
                visible={editModalVisible}
                user={selectedUser}
                onCancel={handleEditModalClose}
            />
        </UsersPageWrapper>
    );
};
