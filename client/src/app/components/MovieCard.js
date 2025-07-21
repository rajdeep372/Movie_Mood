'use client';

import { useState, useRef } from 'react';

export default function MovieCard({ movie }) {
  const [hovered, setHovered] = useState(false);
  const videoRef = useRef(null);

  const handleMouseEnter = () => {
    setHovered(true);
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play();
      videoRef.current.muted = false;
      videoRef.current.volume = 0.5;
    }
  };

  const handleMouseLeave = () => {
    setHovered(false);
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  };

  return (
    <div
      style={styles.card}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Image or Video Preview */}
      <div style={styles.mediaContainer}>
        {!hovered ? (
          <img
            src={movie.poster}
            alt={movie.title}
            style={styles.image}
          />
        ) : (
          <video
            ref={videoRef}
            src={movie.video}
            loop
            muted
            playsInline
            controls={false}
            style={styles.image}
          />
        )}
      </div>

      {/* Movie Info */}
      <div style={styles.infoContainer}>
        <h2 style={styles.title}>{movie.title}</h2>
        <p style={styles.meta}>{movie.year} • {movie.duration} • {movie.rating}</p>
        <p style={styles.description}>{movie.description}</p>
      </div>
    </div>
  );
}

const styles = {
  card: {
    width: '280px',
    height: '500px',
    margin: '1rem',
    borderRadius: '20px',
    overflow: 'hidden',
    background: 'rgba(20, 20, 20, 0.8)',
    backdropFilter: 'blur(10px)',
    color: '#fff',
    boxShadow: '0 8px 20px rgba(0,0,0,0.6)',
    transition: 'transform 0.3s ease',
    cursor: 'pointer',
  },
  mediaContainer: {
    height: '60%',
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    transition: 'transform 0.3s ease-in-out',
  },
  infoContainer: {
    padding: '1rem',
    height: '40%',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
  },
  title: {
    fontSize: '1.4rem',
    fontWeight: 'bold',
    marginBottom: '0.5rem',
    color: '#00D1FF',
    fontFamily: '"Segoe UI", sans-serif',
  },
  meta: {
    fontSize: '0.9rem',
    color: '#d1d1d1',
    marginBottom: '0.6rem',
    fontStyle: 'italic',
  },
  description: {
    fontSize: '0.85rem',
    lineHeight: '1.3',
    color: '#f0f0f0',
  }
};
