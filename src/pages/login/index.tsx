import React from 'react';
import { LoginForm } from '@features/auth/ui/LoginForm';
import styled from 'styled-components';

const LoginPageWrapper = styled.div`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
`;

const LoginCard = styled.div`
  background: white;
  border-radius: 8px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
  padding: 40px;
  min-width: 400px;
`;

export const LoginPage: React.FC = () => {
    return (
        <LoginPageWrapper>
            <LoginCard>
                <LoginForm />
            </LoginCard>
        </LoginPageWrapper>
    );
};
