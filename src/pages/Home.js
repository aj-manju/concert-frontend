import React from 'react';
import { FaHeadphonesAlt, FaUserCircle, FaTicketAlt } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import Footer from './Footer';


function Home() {
  const user = JSON.parse(localStorage.getItem('user'));
  const isAdmin = user?.role === 'admin';

  return (
    <>
      <style>{`
        .home-full {
          min-height: 100vh;
          background: linear-gradient(135deg, #3a1c71, #d76d77, #ffaf7b);
          color: white;
          font-family: 'Segoe UI', sans-serif;
          padding: 5rem 2rem;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          text-align: center;
        }

        .home-title {
          font-size: 3.2rem;
          font-weight: bold;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 1rem;
          margin-bottom: 1rem;
        }

        .home-subtitle {
          font-size: 1.2rem;
          color: #fff0d0;
          margin-bottom: 2.5rem;
          max-width: 700px;
        }

        .welcome-msg {
          font-size: 1.1rem;
          margin-bottom: 2rem;
          color: #ffe066;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
        }

        .explore-button {
          background: #ff5722;
          color: white;
          padding: 0.85rem 2rem;
          border-radius: 50px;
          border: none;
          font-size: 1rem;
          font-weight: 600;
          display: inline-flex;
          align-items: center;
          gap: 0.6rem;
          text-decoration: none;
          transition: all 0.3s ease;
          box-shadow: 0 5px 15px rgba(0,0,0,0.4);
        }

        .explore-button:hover {
          transform: scale(1.05);
          background: #e64a19;
        }

        @media (max-width: 768px) {
          .home-title {
            font-size: 2rem;
            flex-direction: column;
          }
          .home-subtitle {
            font-size: 1rem;
          }
        }
      `}</style>

      <div className="home-full">
        <h1 className="home-title">
          <FaHeadphonesAlt />
          Concert Booking
        </h1>
        <p className="home-subtitle">
          Your one-stop destination for electrifying live shows, rock events, and musical nights!
        </p>

        {user && (
          <div className="welcome-msg">
            <FaUserCircle />
            {isAdmin ? `Welcome Admin ${user.name}` : `Welcome ${user.name}`}
          </div>
        )}

        {!isAdmin && (
          <Link to="/concerts" className="explore-button">
            <FaTicketAlt />
            Explore Concerts
          </Link>
        )}
      </div>

      <Footer /> 
    </>
  );
}

export default Home;
