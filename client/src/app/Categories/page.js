'use client';
import { useState } from 'react';
import Navbar from '../components/Navbar';
import SearchBar from '../components/Searchbar';
import MovieCard from '../components/MovieCard';
import Footer from '../components/Footer';
import moviesData from '../data/movies';

export default function Categories() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = ['all', ...new Set(moviesData.map(movie => movie.type.toLowerCase()))];

  const filteredMovies = moviesData.filter(movie => {
    const matchesSearch = movie.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || movie.type.toLowerCase() === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div style={{
      backgroundImage: "linear-gradient(to bottom right, #0f172a, #1e293b)",
      minHeight: '100vh',
      padding: '2rem',
      fontFamily: 'Poppins, sans-serif',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between'
    }}>
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@600&display=swap');

          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }

          .fade-in {
            animation: fadeIn 0.6s ease-in-out;
          }

          .category-button {
            transition: all 0.3s ease;
            border: none;
            border-radius: 30px;
            background: rgba(255,255,255,0.1);
            backdrop-filter: blur(10px);
            padding: 10px 20px;
            font-weight: bold;
            color: #fff;
            cursor: pointer;
            box-shadow: 0 0 10px rgba(0,123,255,0.3);
          }

          .category-button:hover {
            background: #007bff;
            color: #fff;
            box-shadow: 0 0 20px rgba(0,123,255,0.6);
            transform: scale(1.05);
          }

          .category-button.active {
            background: #007bff;
            color: white;
          }

          .glass-card {
            background: rgba(255, 255, 255, 0.05);
            border-radius: 16px;
            padding: 1rem;
            box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.37);
            backdrop-filter: blur(10px);
            -webkit-backdrop-filter: blur(10px);
            border: 1px solid rgba(255, 255, 255, 0.1);
            transition: transform 0.3s ease, box-shadow 0.3s ease;
          }

          .glass-card:hover {
            transform: translateY(-10px);
            box-shadow: 0 16px 32px rgba(0,123,255,0.3);
          }
        `}
      </style>

      <Navbar />
      <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

      <div style={{
        display: 'flex', justifyContent: 'center', margin: '1.5rem 0', gap: '1rem', flexWrap: 'wrap'
      }}>
        {categories.map((category, index) => (
          <button
            key={index}
            onClick={() => setSelectedCategory(category)}
            className={`category-button ${selectedCategory === category ? 'active' : ''}`}
          >
            {category.charAt(0).toUpperCase() + category.slice(1)}
          </button>
        ))}
      </div>

      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'center',
        gap: '1.5rem',
        paddingBottom: '2rem',
      }}>
        {filteredMovies.length > 0 ? (
          filteredMovies.map((movie, index) => (
            <div className="fade-in glass-card" key={index}>
              <MovieCard movie={movie} />
            </div>
          ))
        ) : (
          <p style={{ color: 'white', fontSize: '1.2rem' }}>No movies found for this category.</p>
        )}
      </div>

      <Footer />
    </div>
  );
}
