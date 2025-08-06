import React, { useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';

function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [message, setMessage] = useState('');

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = e => {
    e.preventDefault();

    axios.post('http://localhost:3000/api/login', form)
      .then(res => {
        const { token, user } = res.data;

        //  Store token and user in localStorage
        localStorage.setItem('token', token);
        localStorage.setItem('user', JSON.stringify(user));
        

        setMessage(' Login successful!');
        navigate('/'); 
      })
      .catch(err => {
        setMessage(err.response?.data?.message || '❌ Login failed');
      });
  };

  return (
    <div className="login-page">
      <div className="login-box">
       
        <h2 className="login-title">Login</h2>

        {message && (
          <div className={`alert ${message.includes('success') ? 'alert-success' : 'alert-danger'} login-alert`}>
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <input
              type="email"
              name="email"
              className="form-control login-input"
              placeholder="Email"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-4">
            <input
              type="password"
              name="password"
              className="form-control login-input"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="btn login-btn">Login</button>
        </form>

        <p className="login-footer">
          Don’t have an account?{" "}
          <Link to="/signup" className="signup-link">Sign Up</Link>
        </p>
      </div>

      <style>{`
        .login-page {
          background: #000;
          color: #b6f3b6;
          font-family: Arial, sans-serif;
          height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
        }
        .login-icon {
          display: block;
          width: 80px;
          height: 80px;
          margin: 0 auto 20px;
        }
        .login-box {
          padding: 30px;
          max-width: 360px;
          width: 100%;
          background: rgba(25, 70, 25, 0.4);
          border-radius: 15px;
          box-shadow: 0 8px 32px 0 rgba(57, 255, 20, 0.6);
          backdrop-filter: blur(8px);
          border: 1.5px solid rgba(57, 255, 20, 0.8);
        }
        .login-title {
          text-align: center;
          margin-bottom: 24px;
          font-family: 'Orbitron', sans-serif;
          font-size: 36px;
          text-shadow: 0 0 10px #39ff14, 0 0 20px #0f0;
          letter-spacing: 1px;
        }
        .login-input {
          background: transparent;
          border: none;
          border-bottom: 2px solid #39ff14;
          color: #b6f3b6;
          caret-color: #39ff14;
        }
        .login-btn {
          width: 100%;
          background-color: #0f5d0f;
          color: #b6f3b6;
          border-radius: 8px;
          padding: 12px;
          font-weight: bold;
          box-shadow: 0 0 18px #39ff14;
          border: 1.5px solid #39ff14;
          transition: all 0.3s ease;
        }
        .login-btn:hover {
          background-color: #29ff29;
          color: #003300;
          box-shadow: 0 0 25px #29ff29;
          border-color: #29ff29;
        }
        .login-footer {
          margin-top: 20px;
          text-align: center;
          font-size: 12px;
          font-family: 'Courier New', monospace;
          color: #7ef07e;
        }
        .signup-link {
          color: #39ff14;
          font-weight: bold;
          text-decoration: none;
        }
        .login-alert {
          font-size: 14px;
          background-color: rgba(57, 255, 20, 0.15);
          color: #a0e0a0;
          border: none;
          box-shadow: 0 0 8px #39ff14;
          border-radius: 6px;
        }
      `}</style>
    </div>
  );
}

export default Login;
