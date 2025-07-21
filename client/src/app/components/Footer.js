import { useEffect, useState } from 'react';

export default function Footer() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Trigger animation after mount
    const timer = setTimeout(() => setVisible(true), 300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <footer style={{ ...styles.footer, ...(visible ? styles.fadeIn : {}) }}>
      <div style={styles.content}>
        <p style={styles.text}>© 2025 <span style={styles.brand}>MovieMood</span>. All rights reserved.</p>
        <p style={styles.smallText}>Made with ❤️ for movie lovers.</p>
      </div>
    </footer>
  );
}

const styles = {
  footer: {
    background: 'rgba(20, 20, 20, 0.95)',
    color: '#fff',
    textAlign: 'center',
    padding: '1.5rem 1rem',
    fontSize: '0.9rem',
    opacity: 0,
    transform: 'translateY(20px)',
    transition: 'opacity 1s ease, transform 1s ease',
    marginTop: 'auto',
    borderTop: '1px solid rgba(255,255,255,0.1)',
  },
  fadeIn: {
    opacity: 1,
    transform: 'translateY(0)',
  },
  content: {
    maxWidth: '960px',
    margin: '0 auto',
  },
  text: {
    marginBottom: '0.3rem',
    fontWeight: '500',
  },
  brand: {
    color: '#ffc107',
    fontWeight: '600',
  },
  smallText: {
    fontSize: '0.75rem',
    color: '#ccc',
  },
};
