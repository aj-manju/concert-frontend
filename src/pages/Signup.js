import React, { useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

function Signup() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [message, setMessage] = useState('');

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = e => {
    e.preventDefault();
    axios.post('http://localhost:3000/api/signup', form)
      .then(res => setMessage('Signup successful!'))
      .catch(err => setMessage(err.response?.data?.message || 'Signup failed'));
  };

  return (
    <div
      className="vh-100 d-flex justify-content-center align-items-center"
      style={{
        background: "#000000",
        color: "#ffb6b6",
        fontFamily: "Arial, sans-serif",
        padding: "10px"
      }}
    >
      <div
        className="p-4 w-100"
        style={{
          maxWidth: "380px",
          background: "rgba(90, 0, 0, 0.3)",
          borderRadius: "16px",
          boxShadow: "0 8px 32px 0 rgba(255, 0, 0, 0.5)",
          backdropFilter: "blur(10px)",
          WebkitBackdropFilter: "blur(10px)",
          border: "1.5px solid rgba(255, 0, 0, 0.7)",
          color: "#ffcccc",
        }}
      >

        <h2
          className="text-center mb-4"
          style={{
            fontFamily: "'Orbitron', sans-serif",
            fontSize: "32px",
            textShadow: "0 0 10px #ff0033, 0 0 20px #cc0000",
            letterSpacing: "1px"
          }}
        >
          Sign Up
        </h2>

        {message && (
          <div
            className={`alert ${message.includes('success') ? 'alert-success' : 'alert-danger'}`}
            style={{
              fontSize: '14px',
              backgroundColor: 'rgba(255, 0, 0, 0.1)',
              color: '#ffcccc',
              border: 'none',
              boxShadow: '0 0 8px #ff0033',
              borderRadius: "6px"
            }}
          >
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <input
              type="text"
              name="name"
              className="form-control border-0 border-bottom"
              style={{
                background: "transparent",
                borderBottom: "2px solid #ff0033",
                color: "#ffcccc",
                caretColor: "#ff0033"
              }}
              placeholder="Name"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <input
              type="email"
              name="email"
              className="form-control border-0 border-bottom"
              style={{
                background: "transparent",
                borderBottom: "2px solid #ff0033",
                color: "#ffcccc",
                caretColor: "#ff0033"
              }}
              placeholder="Email"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <input
              type="password"
              name="password"
              className="form-control border-0 border-bottom"
              style={{
                background: "transparent",
                borderBottom: "2px solid #ff0033",
                color: "#ffcccc",
                caretColor: "#ff0033"
              }}
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-4">
            <input
              type="password"
              name="confirmPassword"
              className="form-control border-0 border-bottom"
              style={{
                background: "transparent",
                borderBottom: "2px solid #ff0033",
                color: "#ffcccc",
                caretColor: "#ff0033"
              }}
              placeholder="Confirm Password"
              value={form.confirmPassword}
              onChange={handleChange}
              required
            />
          </div>

          <button
            type="submit"
            className="btn w-100"
            style={{
              backgroundColor: "#660000",
              color: "#ffcccc",
              borderRadius: "8px",
              padding: "12px",
              fontWeight: "bold",
              boxShadow: "0 0 18px #ff0033",
              border: "1.5px solid #ff0033",
              transition: "all 0.3s ease",
              cursor: "pointer"
            }}
            onMouseEnter={e => {
              e.target.style.backgroundColor = "#ff0033";
              e.target.style.color = "#330000";
              e.target.style.boxShadow = "0 0 25px #ff0033";
              e.target.style.borderColor = "#ff0033";
            }}
            onMouseLeave={e => {
              e.target.style.backgroundColor = "#660000";
              e.target.style.color = "#ffcccc";
              e.target.style.boxShadow = "0 0 18px #ff0033";
              e.target.style.borderColor = "#ff0033";
            }}
          >
            Create Account
          </button>
        </form>

        <p className="mt-3 text-center" style={{ fontSize: "12px", fontFamily: "'Courier New', monospace", color: "#f88" }}>
          Already have an account?{" "}
          <Link to="/login" className="text-decoration-none fw-bold" style={{ color: "#ff0033" }}>
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Signup;
