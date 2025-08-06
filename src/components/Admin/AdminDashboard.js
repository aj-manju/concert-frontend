import React from 'react';
import { Link } from 'react-router-dom';
import { FaMusic, FaPlusCircle, FaClipboardList, FaUserTie } from 'react-icons/fa';

function AdminDashboard() {
  const user = JSON.parse(localStorage.getItem('user'));

  return (
    <>
      <style>{`
        .admin-dashboard {
          height: 100vh;
          background: linear-gradient(to right, #845ec2, #00c9a7);
          display: flex;
          justify-content: center;
          align-items: center;
          font-family: 'Segoe UI', sans-serif;
          padding: 2rem;
        }

        .admin-box {
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(12px);
          padding: 3rem;
          border-radius: 20px;
          text-align: center;
          color: white;
          box-shadow: 0 0 30px rgba(0,0,0,0.4);
          width: 100%;
          max-width: 800px;
          animation: slideFade 1s ease;
        }

        .admin-box h1 {
          font-size: 2.5rem;
          margin-bottom: 1rem;
          text-shadow: 1px 1px 5px black;
        }

        .admin-box p {
          font-size: 1.2rem;
          margin-bottom: 2rem;
          color: #ffe57f;
        }

        .dashboard-links {
          display: flex;
          justify-content: center;
          gap: 1.5rem;
          flex-wrap: wrap;
        }

        .dashboard-link {
          display: flex;
          align-items: center;
          background-color: rgba(0, 0, 0, 0.4);
          padding: 1rem 2rem;
          border-radius: 15px;
          color: white;
          font-weight: 500;
          text-decoration: none;
          box-shadow: 0 0 10px rgba(0,0,0,0.3);
          transition: 0.3s ease;
        }

        .dashboard-link:hover {
          background-color: rgba(255, 255, 255, 0.2);
          transform: scale(1.05);
        }

        .dashboard-link svg {
          margin-right: 10px;
          font-size: 1.2rem;
        }

        @keyframes slideFade {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (max-width: 768px) {
          .dashboard-links {
            flex-direction: column;
            align-items: center;
          }
        }
      `}</style>

      <div className="admin-dashboard">
        <div className="admin-box">
          <h1><FaUserTie /> Welcome Admin{user?.name ? `, ${user.name}` : ''}</h1>
          <p>Manage concerts, create new events, and view user bookings all from one place.</p>

          <div className="dashboard-links">
            <Link to="/admin/concerts" className="dashboard-link">

              <FaMusic /> Manage Concerts
            </Link>
            <Link to="/admin/create" className="dashboard-link">
              <FaPlusCircle /> Create Concert
            </Link>
            <Link to="/admin/allbookings" className="dashboard-link">
              <FaClipboardList /> User Bookings
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}

export default AdminDashboard;
