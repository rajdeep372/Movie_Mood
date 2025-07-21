'use client';
import { useState } from 'react';

export default function HelpPage() {
  const [messages, setMessages] = useState([
    { from: 'bot', text: 'Hello! How can I assist you with movies today?' },
  ]);
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (!input.trim()) return;
    const updated = [...messages, { from: 'user', text: input }];
    const reply = getBotReply(input);
    updated.push({ from: 'bot', text: reply });
    setMessages(updated);
    setInput('');
  };

  const getBotReply = (text) => {
    const msg = text.toLowerCase();
    if (msg.includes('account')) return 'Click Sign Up to create a new account.';
    if (msg.includes('password')) return 'Click Forgot Password to reset it.';
    if (msg.includes('watch')) return 'Streaming is not supported here — just recommendations.';
    return "I'm not sure. Please contact us at chatterjeer477@gmail.com!";
  };

  return (
    <main style={styles.wrapper}>
      <style>{`
        body {
          margin: 0;
          padding: 0;
          background: linear-gradient(145deg, #0a0f1a, #000b1a);
          font-family: 'Segoe UI', sans-serif;
          color: #cfe8ff;
        }

        .glass-box {
          background: rgba(0, 31, 63, 0.25);
          backdrop-filter: blur(16px);
          border-radius: 20px;
          border: 1px solid rgba(0, 153, 255, 0.2);
          box-shadow: 0 0 30px rgba(0, 153, 255, 0.25);
          padding: 2rem;
          margin-bottom: 2rem;
          transition: all 0.3s ease;
        }

        h1, h2 {
          text-align: center;
          color: #33ccff;
          text-shadow: 0 0 10px #33ccff;
        }

        ul {
          padding-left: 1.5rem;
        }

        li {
          margin-bottom: 1rem;
          line-height: 1.6;
        }

        .chat-window {
          background: rgba(0, 17, 34, 0.4);
          border-radius: 12px;
          padding: 1rem;
          height: 220px;
          overflow-y: auto;
          margin-bottom: 1rem;
          border: 1px solid rgba(51, 204, 255, 0.2);
        }

        .bot-msg, .user-msg {
          margin-bottom: 1rem;
          padding: 0.8rem 1.2rem;
          border-radius: 12px;
          max-width: 80%;
        }

        .bot-msg {
          background: rgba(0, 63, 126, 0.3);
          color: #00d9ff;
          box-shadow: 0 0 10px rgba(0, 255, 255, 0.3);
        }

        .user-msg {
          background: #33ccff;
          color: #000;
          margin-left: auto;
          box-shadow: 0 0 5px #33ccff;
        }

        .input-row {
          display: flex;
          gap: 10px;
        }

        input {
          flex: 1;
          padding: 0.7rem 1rem;
          background-color: #011529;
          color: #aee2ff;
          border: 1px solid #33ccff;
          border-radius: 10px;
          outline: none;
        }

        button {
          background: linear-gradient(135deg, #00bfff, #006eff);
          color: #fff;
          border: none;
          padding: 0.7rem 1.2rem;
          border-radius: 10px;
          font-weight: bold;
          cursor: pointer;
          box-shadow: 0 0 10px #00bfff, 0 0 20px #006eff;
          transition: background 0.3s ease;
        }

        button:hover {
          background: linear-gradient(135deg, #008ecc, #0044cc);
        }

        a {
          color: #66d9ff;
          text-decoration: underline;
        }

        @media (max-width: 600px) {
          .glass-box {
            padding: 1rem;
          }
          input, button {
            font-size: 1rem;
          }
        }
      `}</style>

      <h1>🌀 Help & Support</h1>

      <section className="glass-box">
        <h2>❓ FAQs</h2>
        <ul>
          <li><strong>How do I sign up?</strong> Click the Sign Up button on the home page.</li>
          <li><strong>I forgot my password</strong> — Use the "Forgot Password" link on login.</li>
          <li><strong>Can I stream movies?</strong> This site only recommends trending movies. No streaming available.</li>
        </ul>
      </section>

      <section className="glass-box">
        <h2>🤖 Virtual ChatBot</h2>
        <div className="chat-window">
          {messages.map((msg, i) => (
            <div key={i} className={msg.from === 'bot' ? 'bot-msg' : 'user-msg'}>
              <strong>{msg.from === 'bot' ? 'Bot' : 'You'}:</strong> {msg.text}
            </div>
          ))}
        </div>
        <div className="input-row">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask something like 'How to register?'"
          />
          <button onClick={handleSend}>Send</button>
        </div>
      </section>

      <section className="glass-box">
        <h2>📩 Contact Us</h2>
        <p>
          Email: <a href="mailto:chatterjeer477@gmail.com">chatterjeer477@gmail.com</a><br />
          Phone: +91-7044137385
        </p>
      </section>
    </main>
  );
}

const styles = {
  wrapper: {
    padding: '2rem',
    maxWidth: '900px',
    margin: '0 auto',
  },
};
