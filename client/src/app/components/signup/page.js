'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Signup({ onClose }) {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [message, setMessage] = useState('');
  const router = useRouter();

  const handleRegister = () => {
    // Simulate fake signup success
    if (formData.name && formData.email && formData.password) {
      setMessage('Signup successful!');
      setTimeout(() => {
        setMessage('');
        router.push('/');
      }, 1200);
    } else {
      setMessage('Please fill in all fields.');
    }
  };

  return (
    <div style={styles.modal}>
      <div style={styles.formBox}>
        <h2 style={styles.title}>🎬 Create Your Account</h2>

        <input
          placeholder="Full Name"
          type="text"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          style={styles.input}
        />
        <input
          placeholder="Email"
          type="email"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          style={styles.input}
        />
        <input
          placeholder="Password"
          type="password"
          value={formData.password}
          onChange={(e) => setFormData({ ...formData, password: e.target.value })}
          style={styles.input}
        />

        <button onClick={handleRegister} style={styles.registerButton}>
          Register
        </button>

        <button onClick={onClose || (() => router.push('/'))} style={styles.closeButton}>
          Close
        </button>

        {message && (
          <p style={{ color: message.includes('successful') ? '#4ade80' : '#f87171', textAlign: 'center' }}>
            {message}
          </p>
        )}
      </div>
    </div>
  );
}

const styles = {
  modal: {
    position: 'fixed',
    top: 0, left: 0,
    width: '100vw', height: '100vh',
    background: 'radial-gradient(ellipse at center, #100000 0%, #000000 100%)',
    display: 'flex', justifyContent: 'center', alignItems: 'center',
    fontFamily: `'Poppins', sans-serif`,
    zIndex: 1000,
  },
  formBox: {
    backdropFilter: 'blur(20px)',
    background: 'linear-gradient(145deg, rgba(50,0,0,0.6), rgba(20,0,0,0.7))',
    border: '1px solid rgba(255, 0, 0, 0.25)',
    boxShadow:
      '0 0 25px rgba(255, 0, 0, 0.2), 0 0 50px rgba(255, 0, 0, 0.1), inset 0 0 10px rgba(255, 255, 255, 0.02)',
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
  registerButton: {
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
