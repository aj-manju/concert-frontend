import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaUserCircle, FaSignOutAlt, FaMusic, FaClipboardList, FaHeadphones } from 'react-icons/fa';

function Navbar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <>
      <style>{`
        .gradient-navbar {
          background: linear-gradient(to right,rgb(203, 17, 26),rgb(224, 16, 68));
          font-family: 'Segoe UI', sans-serif;
          font-size: 1rem;
          font-weight: 500;
          position: sticky;
          top: 0;
          z-index: 999;
        }

        .navbar-brand {
          color: white !important;
          font-size: 1.7rem;
          font-weight: bold;
          display: flex;
          align-items: center;
        }

        .navbar-brand svg {
          margin-right: 8px;
        }

        .nav-link {
          color: white !important;
          margin: 0 10px;
        }

        .nav-link:hover {
          color: #ffe082 !important;
        }

        .dropdown-menu {
          border-radius: 10px;
          box-shadow: 0 6px 12px rgba(0,0,0,0.2);
        }

        footer {
          background: linear-gradient(to right, #6a11cb, #2575fc);
          color: white;
          text-align: center;
          padding: 1rem 0;
          font-family: 'Segoe UI', sans-serif;
          font-size: 1rem;
        }
      `}</style>

      <nav className="navbar navbar-expand-lg gradient-navbar shadow px-4 py-2">
        <Link className="navbar-brand" to="/">
          <FaHeadphones /> Concert Booking
        </Link>

        <div className="collapse navbar-collapse">
          <ul className="navbar-nav ms-auto">

            {/* Home link */}
            <li className="nav-item">
              <Link className="nav-link" to="/">Home</Link>
            </li>

            {!user && (
              <>
            
                <li className="nav-item">
                  <Link className="nav-link" to="/login">Login</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/signup">Signup</Link>
                </li>
              </>
            )}

            {user?.role === "admin" && (
              <li className="nav-item dropdown">
                <a className="nav-link dropdown-toggle" href="#/" role="button" data-bs-toggle="dropdown">
                  <FaUserCircle className="me-2" />
                  Welcome Admin ({user.name})
                </a>
                <ul className="dropdown-menu dropdown-menu-end">
                  <li><Link className="dropdown-item" to="/admin/concerts"> Manage Concerts</Link></li>
                  <li><Link className="dropdown-item" to="/admin/CreateConcert"> Create Concert</Link></li>
                  <li><Link className="dropdown-item" to="/admin/allbookings">User Bookings</Link></li>
                  <li><hr className="dropdown-divider" /></li>
                  <li>
                    <button className="dropdown-item text-danger" onClick={handleLogout}>
                      <FaSignOutAlt className="me-2" /> Logout
                    </button>
                  </li>
                </ul>
              </li>
            )}

            {user?.role === "user" && (
              <li className="nav-item dropdown">
                <a className="nav-link dropdown-toggle" href="#/" role="button" data-bs-toggle="dropdown">
                  <FaUserCircle className="me-2" />
                  Welcome {user.name}
                </a>
                <ul className="dropdown-menu dropdown-menu-end">
                  <li><Link className="dropdown-item" to="/user/concerts"><FaMusic className="me-2" /> Upcoming Concert</Link></li>
                  <li><Link className="dropdown-item" to="/user/bookings"><FaClipboardList className="me-2" /> My Bookings</Link></li>
                  <li><hr className="dropdown-divider" /></li>
                  <li>
                    <button className="dropdown-item text-danger" onClick={handleLogout}>
                      <FaSignOutAlt className="me-2" /> Logout
                    </button>
                  </li>
                </ul>
              </li>
            )}
          </ul>
        </div>
      </nav>
    </>
  );
}

export default Navbar;
