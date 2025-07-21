'use client';

export default function SearchBar({ searchTerm, setSearchTerm }) {
  return (
    <div style={styles.container}>
      <style>
        {`
          input::placeholder {
            color: #ccc;
            font-style: italic;
          }

          input:hover {
            transform: scale(1.03);
            box-shadow: 0 12px 40px rgba(0, 123, 255, 0.4), inset 0 0 10px rgba(255, 255, 255, 0.15);
          }
        `}
      </style>

      <input
        type="text"
        placeholder="🔍 Search Movies..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={styles.input}
      />
    </div>
  );
}

const styles = {
  container: {
    textAlign: 'center',
    padding: '2rem 1rem',
  },
  input: {
    padding: '0.9rem 1.5rem',
    width: '340px',
    maxWidth: '90%',
    borderRadius: '50px',
    border: '1px solid rgba(255, 255, 255, 0.3)',
    background: 'rgba(255, 255, 255, 0.08)',
    color: '#fff',
    fontSize: '1.1rem',
    fontFamily: 'Poppins, sans-serif',
    outline: 'none',
    boxShadow: '0 8px 30px rgba(0, 123, 255, 0.2), inset 0 0 8px rgba(255, 255, 255, 0.1)',
    backdropFilter: 'blur(10px)',
    transition: 'all 0.4s ease-in-out',
  },
};
