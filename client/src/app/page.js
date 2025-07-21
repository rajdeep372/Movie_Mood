'use client';

import Navbar from './components/Navbar';
import SearchBar from './components/Searchbar';
import Footer from './components/Footer';
import moviesData from './data/movies';
import { useState } from 'react';

export default function Home() {
  const [searchTerm, setSearchTerm] = useState('');
  const [openFaq, setOpenFaq] = useState(null);

  const trendingMovies = [
    { title: 'Superman', image: '/images/Superman.jpg', description: 'A hero saves the world.', url: 'https://youtu.be/Ox8ZLF6cGM0?si=UbqYs9GJOT6eGX-T' },
    { title: 'Smurfs', image: '/images/Smurfs.jpg', description: 'Tiny blue adventures.', url: 'https://youtu.be/s18jQqtGsMw?si=k3PWIWVdsipN-Gf2' },
    { title: 'Eddington', image: '/images/Eddington.jpg', description: 'Science and space.', url: 'https://youtu.be/oL6jZqExlIk?si=69qkIh-AMU0W2280' },
    { title: 'I Know What You Did Last Summer', image: '/images/I Know What You Did Last Summer.jpg', description: 'A haunting past.', url: 'https://youtu.be/IceTkSOSNJI?si=FlZBrdH0H71VEWOL' },
    { title: 'Jurassic World Rebirth', image: '/images/Jurassic World Rebirth.jpg', description: 'Dinosaurs unleashed.', url: 'https://youtu.be/jan5CFWs9ic?si=JC1z2O3oQ4E8B_oI' },
  ];

  const filteredMovies = moviesData.filter(movie =>
    movie.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const handleCardClick = (url) => {
    window.open(url, '_blank');
  };

  return (
    <div style={styles.wrapper}>
      <video autoPlay loop muted playsInline style={styles.backgroundVideo}>
        <source src="/images/animation3.mp4" type="video/mp4" />
      </video>

      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@600&family=Poppins:wght@400;600&display=swap');
          body { font-family: 'Poppins', sans-serif; margin: 0; }
          .fade-up { animation: fadeUp 1s ease-in-out; }
          @keyframes fadeUp {
            from { transform: translateY(30px); opacity: 0; }
            to { transform: translateY(0); opacity: 1; }
          }
          .movie-card { perspective: 1000px; }
          .card-inner {
            position: relative;
            width: 100%;
            height: 100%;
            transition: transform 0.8s;
            transform-style: preserve-3d;
          }
          .movie-card:hover .card-inner { transform: rotateY(180deg); }
          .card-front, .card-back {
            position: absolute;
            width: 100%;
            height: 100%;
            backface-visibility: hidden;
            border-radius: 12px;
            overflow: hidden;
          }
          .card-back {
            background: rgba(0,0,0,0.85);
            color: #fff;
            transform: rotateY(180deg);
            display: flex;
            justify-content: center;
            align-items: center;
            padding: 1rem;
            text-align: center;
          }
          .movie-title {
            position: absolute;
            bottom: 0;
            width: 100%;
            background: rgba(0,0,0,0.6);
            color: #fff;
            text-align: center;
            padding: 0.4rem;
            font-size: 1rem;
          }
        `}
      </style>

      <div style={styles.page}>
        <Navbar />
        <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

        <h2 className="text-white text-center mt-4 text-2xl">
          Welcome to Movie World
        </h2>

        {/* 🔥 Trending Movies */}
        <div className="fade-up" style={styles.section}>
          <h2 style={styles.sectionHeader}>🔥 Trending Movies</h2>
          <div style={styles.trendingContainer}>
            {trendingMovies.map((movie, index) => (
              <div key={index} className="movie-card" style={styles.trendingCard} onClick={() => handleCardClick(movie.url)}>
                <div className="card-inner">
                  <div className="card-front">
                    <img src={movie.image} alt={movie.title} style={styles.trendingImage} />
                    <div className="movie-title">{movie.title}</div>
                  </div>
                  <div className="card-back">
                    <p>{movie.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 🎬 All Movies */}
        <div className="fade-up" style={styles.section}>
          <h2 style={styles.sectionHeader}>🎬 All Movies</h2>
          <div style={styles.trendingContainer}>
            {filteredMovies.length > 0 ? (
              filteredMovies.map((movie, index) => (
                <div key={index} className="movie-card" style={styles.trendingCard} onClick={() => handleCardClick(movie.video)}>
                  <div className="card-inner">
                    <div className="card-front">
                      <img src={movie.poster} alt={movie.title} style={styles.trendingImage} />
                      <div className="movie-title">{movie.title}</div>
                    </div>
                    <div className="card-back">
                      <p>{movie.description}</p>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <p style={styles.noResults}>No movies found</p>
            )}
          </div>
        </div>

        {/* ❓ FAQ */}
        <div className="fade-up" style={styles.section}>
          <h2 style={styles.sectionHeader}>❓ Frequently Asked Questions</h2>
          <div style={styles.faqContainer}>
            {[{ question: 'What is MovieMood?', answer: 'MovieMood helps you discover trending, family, horror, and comedy movies.' },
              { question: 'Can I stream movies?', answer: 'We provide recommendations and trailers, not full movie streaming.' },
              { question: 'Is this service free?', answer: 'Yes, all recommendations are completely free.' },
              { question: 'How do I find movies?', answer: 'Use the search bar to find by title or keyword.' }].map((faq, index) => (
              <div key={index} style={styles.faqItem}>
                <div style={styles.faqQuestion} onClick={() => toggleFaq(index)}>
                  {faq.question}
                  <span style={styles.arrow}>{openFaq === index ? '▲' : '▼'}</span>
                </div>
                {openFaq === index && <div style={styles.faqAnswer}>{faq.answer}</div>}
              </div>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}

const styles = {
  wrapper: {
    display: 'flex',
    flexDirection: 'column',
    minHeight: '100vh',
    position: 'relative',
    zIndex: 1,
  },
  page: {
    flex: 1,
    padding: '2rem',
    color: '#fff',
    fontFamily: 'Poppins, sans-serif',
  },
  backgroundVideo: {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100vw',
    height: '100vh',
    objectFit: 'cover',
    zIndex: 0,
  },
  section: {
    backgroundColor: 'rgba(0,0,0,0.5)',
    borderRadius: '12px',
    padding: '1rem 1.5rem',
    margin: '2rem auto',
    maxWidth: '960px',
    backdropFilter: 'blur(3px)',
  },
  sectionHeader: {
    textAlign: 'center',
    color: '#ffc107',
    fontSize: '1.6rem',
    fontWeight: '600',
    marginBottom: '1.5rem',
    textShadow: '1px 1px 3px #000',
  },
  trendingContainer: {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: '1.5rem',
  },
  trendingCard: {
    width: '180px',
    height: '270px',
    borderRadius: '12px',
    cursor: 'pointer',
  },
  trendingImage: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  noResults: {
    fontSize: '1.2rem',
    color: '#ffcccc',
    textAlign: 'center',
  },
  faqContainer: {
    maxWidth: '800px',
    margin: '0 auto',
    borderRadius: '10px',
  },
  faqItem: {
    marginBottom: '1rem',
    borderBottom: '1px solid rgba(255,255,255,0.3)',
  },
  faqQuestion: {
    fontWeight: '600',
    fontSize: '0.95rem',
    padding: '0.5rem',
    cursor: 'pointer',
    display: 'flex',
    justifyContent: 'space-between',
  },
  faqAnswer: {
    padding: '0.5rem 1rem',
    fontSize: '0.9rem',
    color: '#e0e0e0',
  },
  arrow: {
    fontSize: '1rem',
  },
};
