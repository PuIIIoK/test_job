import React from 'react';
import { Result, Button } from 'antd';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';

const NotFoundWrapper = styled.div`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f0f2f5;
`;

export const NotFoundPage: React.FC = () => {
    const navigate = useNavigate();

    return (
        <NotFoundWrapper>
            <Result
                status="404"
                title="404"
                subTitle="Извините, страница, которую вы посетили, не существует."
                extra={
                    <Button type="primary" onClick={() => navigate('/')}>
                        Вернуться на главную
                    </Button>
                }
            />
        </NotFoundWrapper>
    );
};
