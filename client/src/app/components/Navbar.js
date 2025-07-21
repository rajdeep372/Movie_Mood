'use client';

import { useRouter } from 'next/navigation';

export default function Navbar() {
  const router = useRouter();

  const playClickSound = () => {
    const context = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = context.createOscillator();
    const gainNode = context.createGain();

    oscillator.type = 'square';
    oscillator.frequency.value = 1000;

    oscillator.connect(gainNode);
    gainNode.connect(context.destination);

    oscillator.start();
    gainNode.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + 0.1);
    oscillator.stop(context.currentTime + 0.1);
  };

  const handleClick = (url) => {
    playClickSound();
    router.push(url);
  };

  return (
    <>
      <style>{`
        .navbar {
          background: linear-gradient(145deg, #0d1b2a, #1a2638);
          box-shadow:
            0 4px 8px rgba(0, 0, 0, 0.4),
            0 10px 20px rgba(0, 0, 0, 0.3),
            inset 0 1px 0 rgba(255, 255, 255, 0.1);
          border-radius: 0 0 20px 20px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          padding: 1rem 2rem;
          position: sticky;
          top: 0;
          z-index: 999;
          font-family: "Poppins", sans-serif;
        }

        .logo {
          font-size: 2.5rem;
          background: linear-gradient(90deg, #ff4e50, #f9d423);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          font-weight: 900;
          text-shadow: 0 0 10px rgba(255, 215, 0, 0.6);
          transform: perspective(500px) rotateX(8deg);
          cursor: pointer;
        }

        .links {
          display: flex;
          gap: 1rem;
          flex-wrap: wrap;
          align-items: center;
        }

        .link, .login, .signup, .account-icon {
          text-decoration: none;
          font-size: 1rem;
          padding: 0.6rem 1.2rem;
          border-radius: 12px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease-in-out;
          transform-style: preserve-3d;
          box-shadow:
            0 4px 6px rgba(0, 0, 0, 0.4),
            inset 0 -2px 4px rgba(255, 255, 255, 0.05);
        }

        .link {
          color: #ffffff;
          background: rgba(255, 255, 255, 0.05);
        }

        .link:hover {
          background: rgba(255, 255, 255, 0.1);
          transform: scale(1.1) translateZ(5px);
        }

        .login {
          background: linear-gradient(145deg, #ff2e63, #ff6b81);
          color: white;
          box-shadow:
            0 5px 15px rgba(255, 46, 99, 0.5),
            inset 0 -2px 4px rgba(255, 255, 255, 0.1);
        }

        .login:hover {
          background: #ff2e63;
          transform: scale(1.1) rotateX(5deg);
        }

        .signup {
          background: linear-gradient(145deg, #00c6ff, #0072ff);
          color: white;
          box-shadow:
            0 5px 15px rgba(0, 114, 255, 0.5),
            inset 0 -2px 4px rgba(255, 255, 255, 0.1);
        }

        .signup:hover {
          background: #0072ff;
          transform: scale(1.1) rotateX(5deg);
        }

        .account-icon {
          background: linear-gradient(145deg, #2e86de, #1e3799);
          color: #ffffff;
          font-size: 1.4rem;
          padding: 0.6rem 1rem;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          box-shadow:
            0 5px 15px rgba(46, 134, 222, 0.4),
            inset 0 -2px 4px rgba(255, 255, 255, 0.05);
        }

        .account-icon:hover {
          transform: scale(1.15) translateZ(5px);
          background: linear-gradient(145deg, #1e3799, #2e86de);
        }
      `}</style>

      <nav className="navbar">
        <h2 className="logo" onClick={() => handleClick('/')}>🎬 MovieMood</h2>
        <div className="links">
          <span className="link" onClick={() => handleClick('/')}>Home</span>
          <span className="link" onClick={() => handleClick('/Categories')}>Categories</span>
          <span className="link" onClick={() => handleClick('/components/Help')}>Help</span>
          <span className="login" onClick={() => handleClick('/components/login')}>Login</span>
          <span className="signup" onClick={() => handleClick('/components/signup')}>Signup</span>
          <span className="account-icon" onClick={() => handleClick('/components/account')}>👤</span>
        </div>
      </nav>
    </>
  );
}
