'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function Login({ onClose }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const router = useRouter();

  const handleLogin = async () => {
    // Simulate fake login for frontend demo
    if (email === 'test@example.com' && password === '123456') {
      setSuccess('Login successful!');
      setError('');
      setTimeout(() => router.push('/'), 1000); // Navigate after delay
    } else {
      setError('Invalid email or password');
      setSuccess('');
    }
  };

  const handleForgotPassword = () => {
    alert('A password reset link has been sent to your email.');
  };

  return (
    <div style={styles.modal}>
      <div style={styles.formBox}>
        <h2 style={styles.title}>🎬 MovieMood Login</h2>

        <input
          placeholder="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={styles.input}
        />
        <input
          placeholder="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={styles.input}
        />

        <button onClick={handleForgotPassword} style={styles.forgotLink}>
          Forgot Password?
        </button>

        <button onClick={handleLogin} style={styles.loginButton}>Login</button>

        {error && <p style={styles.errorMessage}>{error}</p>}
        {success && <p style={{ ...styles.errorMessage, color: '#4ade80' }}>{success}</p>}

        <p style={styles.signUpPrompt}>
          Don&apos;t have an account?{' '}
          <Link href="/components/signup" style={styles.signupLink}>Sign up</Link>
        </p>

        <button onClick={onClose || (() => router.push('/'))} style={styles.closeButton}>Close</button>
      </div>
    </div>
  );
}

const styles = {
  modal: {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100vw',
    height: '100vh',
    background: 'radial-gradient(ellipse at center, #100000 0%, #000000 100%)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    fontFamily: `'Poppins', sans-serif`,
    zIndex: 1000,
  },
  formBox: {
    backdropFilter: 'blur(20px)',
    background: 'linear-gradient(145deg, rgba(50,0,0,0.6), rgba(20,0,0,0.7))',
    border: '1px solid rgba(255, 0, 0, 0.25)',
    boxShadow:
      '0 0 20px rgba(255, 0, 0, 0.3), 0 0 40px rgba(255, 0, 0, 0.15), inset 0 0 10px rgba(255, 255, 255, 0.02)',
    padding: '2.5rem',
    borderRadius: '20px',
    width: '360px',
    display: 'flex',
    flexDirection: 'column',
    gap: '1.2rem',
    color: '#fca5a5',
    transform: 'translateZ(20px)',
  },
  title: {
    textAlign: 'center',
    fontSize: '1.9rem',
    color: '#f87171',
    textShadow: '0 0 10px #ef4444, 0 0 20px rgba(239, 68, 68, 0.3)',
    marginBottom: '1rem',
  },
  input: {
    padding: '12px',
    borderRadius: '12px',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    color: '#fecaca',
    fontSize: '15px',
    boxShadow: 'inset 0 0 8px rgba(255, 0, 0, 0.1)',
    outline: 'none',
    transition: 'border 0.3s, box-shadow 0.3s',
  },
  forgotLink: {
    background: 'none',
    border: 'none',
    color: '#6275e4ff',
    textAlign: 'right',
    cursor: 'pointer',
    fontSize: '14px',
    marginTop: '-10px',
    marginBottom: '10px',
    padding: 0,
    textDecoration: 'underline',
  },
  loginButton: {
    padding: '12px',
    background: 'linear-gradient(135deg, #dc2626, #7f1d1d)',
    color: '#fff',
    fontWeight: '600',
    border: 'none',
    borderRadius: '12px',
    cursor: 'pointer',
    fontSize: '15px',
    boxShadow: '0 0 10px #dc2626, 0 0 20px #7f1d1d',
    transition: 'all 0.3s ease',
  },
  errorMessage: {
    color: '#f87171',
    fontSize: '13px',
    textAlign: 'center',
    marginTop: '-10px',
  },
  signUpPrompt: {
    textAlign: 'center',
    fontSize: '14px',
    marginTop: '10px',
    color: '#fca5a5',
  },
  signupLink: {
    color: '#93c5fd',
    fontWeight: 'bold',
    textDecoration: 'underline',
    cursor: 'pointer',
  },
  closeButton: {
    backgroundColor: 'transparent',
    color: '#fca5a5',
    border: '1px solid #7f1d1d',
    borderRadius: '10px',
    padding: '10px',
    fontSize: '14px',
    cursor: 'pointer',
    transition: '0.2s',
  },
};
