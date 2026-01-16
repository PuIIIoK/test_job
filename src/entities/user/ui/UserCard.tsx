import React from 'react';
import { User } from '@shared/types';
import { formatDate } from '@shared/lib/date';
import { Card, Avatar, Typography } from 'antd';
import { UserOutlined } from '@ant-design/icons';
import styled from 'styled-components';

const { Text } = Typography;

const StyledCard = styled(Card)`
  cursor: pointer;
  transition: all 0.3s;
  
  &:hover {
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    transform: translateY(-2px);
  }
`;

const UserInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

const UserDetails = styled.div`
  flex: 1;
`;

const UserName = styled(Text)`
  font-size: 16px;
  font-weight: 500;
  display: block;
  margin-bottom: 4px;
`;

const UserDate = styled(Text)`
  font-size: 14px;
  color: #666;
`;

interface UserCardProps {
    user: User;
    onClick: (user: User) => void;
}

export const UserCard: React.FC<UserCardProps> = ({ user, onClick }) => {
    return (
        <StyledCard onClick={() => onClick(user)}>
            <UserInfo>
                <Avatar
                    size={64}
                    src={user.avatar}
                    icon={<UserOutlined />}
                />
                <UserDetails>
                    <UserName>{user.name}</UserName>
                    <UserDate>Зарегистрирован: {formatDate(user.createdAt)}</UserDate>
                </UserDetails>
            </UserInfo>
        </StyledCard>
    );
};
