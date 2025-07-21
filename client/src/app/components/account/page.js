'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function AccountPage() {
  const router = useRouter();
  const [user, setUser] = useState(null);

  const [watchlist] = useState([
    {
      title: "The Shawshank Redemption",
      rating: "9.3",
      poster: "/images/shawshank.jpeg",
    },
    {
      title: "3 Idiots",
      rating: "8.4",
      poster: "/images/3idiots.jpeg",
    },
    {
      title: "Money Heist",
      rating: "8.2",
      poster: "/images/money.jpg",
    },
  ]);

  // Simulate user being already logged in (no backend check)
  useEffect(() => {
    const mockUser = {
      name: 'John Doe',
      email: 'john@example.com',
      avatar: '/images/avtar.png',
    };
    setUser(mockUser);
  }, []);

  const handleLogout = () => {
    // Just redirect without calling backend
    router.push('/components/login');
  };

  return (
    <>
      <style>{`
        .account-container {
          padding: 40px;
          color: white;
          background: linear-gradient(to right, #111, #222);
          min-height: 100vh;
        }
        .profile {
          text-align: center;
          margin-bottom: 40px;
        }
        .avatar {
          width: 120px;
          height: 120px;
          border-radius: 50%;
          margin-bottom: 10px;
          box-shadow: 0 0 15px red;
        }
        .name {
          font-size: 1.8rem;
          font-weight: bold;
        }
        .email {
          font-size: 1rem;
          color: #ccc;
        }
        .watchlist-section {
          margin-top: 30px;
        }
        .watchlist-title {
          font-size: 1.6rem;
          margin-bottom: 20px;
        }
        .watchlist {
          display: flex;
          gap: 20px;
          flex-wrap: wrap;
        }
        .movie-card {
          background: #1c1c1c;
          border-radius: 10px;
          padding: 10px;
          width: 160px;
          box-shadow: 0 0 10px rgba(255, 0, 0, 0.3);
        }
        .poster {
          width: 100%;
          height: 220px;
          border-radius: 8px;
          object-fit: cover;
        }
        .movie-title {
          font-weight: bold;
          margin-top: 10px;
        }
        .rating {
          color: gold;
          font-size: 0.9rem;
        }
        .logout-btn {
          margin-top: 30px;
          background: red;
          border: none;
          padding: 12px 24px;
          border-radius: 8px;
          color: white;
          font-weight: bold;
          cursor: pointer;
          transition: background 0.3s;
        }
        .logout-btn:hover {
          background: darkred;
        }
      `}</style>

      <div className="account-container">
        {user && (
          <>
            <div className="profile">
              <img src={user.avatar} alt="User Avatar" className="avatar" />
              <div className="name">{user.name}</div>
              <div className="email">{user.email}</div>
            </div>

            <div className="watchlist-section">
              <div className="watchlist-title">🎞️ Your Watchlist</div>
              <div className="watchlist">
                {watchlist.map((movie, index) => (
                  <div className="movie-card" key={index}>
                    <img src={movie.poster} alt={movie.title} className="poster" />
                    <div className="movie-title">{movie.title}</div>
                    <div className="rating">⭐ {movie.rating}</div>
                  </div>
                ))}
              </div>
            </div>

            <button className="logout-btn" onClick={handleLogout}>
              Logout
            </button>
          </>
        )}
      </div>
    </>
  );
}
