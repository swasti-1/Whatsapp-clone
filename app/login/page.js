"use client";
import { Button } from "@mui/material";
import Head from "next/head";
import styled, { keyframes } from "styled-components";
import { auth, provider } from "../firebase";
import { signInWithPopup } from 'firebase/auth';

function Login() {
  const signIn = () => {
    signInWithPopup(auth, provider).catch(alert);
  };

  return (
    <Container>
      <Head>
        <title>Talksy Clone Login</title>
      </Head>
      <LoginCard>
        <Logo src="/images/logos/logo-M.png" alt="Talksy Logo" />

        <Title>Welcome to Talksy </Title>
        <Subtitle>Sign in to continue chatting</Subtitle>
        <Button variant="contained" onClick={signIn} sx={{ mt: 3, bgcolor: '#0b93f6', color: 'white', ':hover': { bgcolor: '#0a7cd4' } }}>
          Sign in with Google
        </Button>
      </LoginCard>
    </Container>
  );
}

export default Login;

// Animations
const pulse = keyframes`
  0% { transform: scale(1); }
  50% { transform: scale(1.02); }
  100% { transform: scale(1); }
`;

// Styled Components
const Container = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  background: linear-gradient(135deg, #74ebd5 0%, #ACB6E5 100%);
`;

const LoginCard = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 80px 60px;
  background-color: #ffffff;
  border-radius: 20px;
  box-shadow: 0px 15px 40px rgba(0,0,0,0.2);
  text-align: center;
  animation: ${pulse} 2s infinite;
`;

const Logo = styled.img`
  width: 150px;
  height: 150px;
  margin-bottom: 30px;
`;

const Title = styled.h1`
  font-size: 28px;
  font-weight: 700;
  color: #0b93f6;
  margin-bottom: 10px;
`;

const Subtitle = styled.p`
  font-size: 16px;
  color: #555;
  margin-bottom: 30px;
`;
