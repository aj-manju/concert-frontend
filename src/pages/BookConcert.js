import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const BookConcert = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [concert, setConcert] = useState(null);
  const [count, setCount] = useState(1);
  const [error, setError] = useState('');
  const [remaining, setRemaining] = useState(0);
  const [successMsg, setSuccessMsg] = useState('');

  useEffect(() => {
    axios
      .get(`http://localhost:3000/api/concerts/id/${id}`)
      .then((res) => {
        const data = res.data.concert || res.data;
        setConcert(data);
        setRemaining(data.availableTickets || 0);
      })
      .catch((err) => {
        console.error('Error fetching concert:', err);
        setError('Failed to load concert');
      });
  }, [id]);

  const handleChange = (e) => {
    const value = parseInt(e.target.value);
    setCount(value);

    if (isNaN(value) || value < 1) {
      setError('Please enter at least 1 ticket');
      setRemaining(concert.availableTickets);
    } else if (value > 3) {
      setError('You can book a maximum of 3 tickets');
      setRemaining(concert.availableTickets);
    } else if (value > concert.availableTickets) {
      setError('Not enough tickets available');
      setRemaining(concert.availableTickets);
    } else {
      setError('');
      setRemaining(concert.availableTickets - value);
    }
  };

  const handleBooking = (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');

    if (!token) {
      setError('You must be logged in to book a ticket.');
      return;
    }

    axios
      .post(
        `http://localhost:3000/api/book/${concert._id}`,
        { count },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )
      .then((res) => {
        const booking = res.data.booking || res.data;
        const bookingId = booking._id;

        if (!bookingId) {
          setError('Booking successful, but no confirmation ID found.');
          return;
        }

        setSuccessMsg('Booking successful! Redirecting to confirmation...');

        setTimeout(() => {
          navigate(`/booking/confirm/${bookingId}`);
        }, 1500);
      })
      .catch((err) => {
        console.error('Booking error:', err.response?.data || err);
        setError(err.response?.data?.message || 'Booking failed');
      });
  };

  if (!concert) return <p className="text-center mt-5 text-light">Loading concert details...</p>;

  return (
    <div>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@500&display=swap');
        body {
          background: linear-gradient(135deg, #fceabb 0%, #f8b6d2 100%);
          font-family: 'Orbitron', Tahoma, Geneva, Verdana, sans-serif;
          color: #222;
          margin: 0;
          min-height: 100vh;
        }
        .booking-box {
          background: rgba(255, 240, 245, 0.85);
          backdrop-filter: blur(10px);
          border-radius: 20px;
          padding: 40px;
          margin-top: 60px;
          box-shadow: 0 8px 32px rgba(255, 182, 193, 0.15);
        }
        h1 {
          font-size: 2.4rem;
          font-weight: 700;
          text-align: center;
          background: linear-gradient(to right, #ffb6c1, #ff69b4);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          text-shadow: 3px 3px 10px rgba(255, 182, 193, 0.12);
          margin-bottom: 40px;
        }
        .concert-name {
          text-align: center;
          font-size: 1.8rem;
          color: #ff69b4;
          font-weight: bold;
        }
        .btn-custom {
          background: linear-gradient(45deg, #ffb6c1, #ff69b4);
          color: white;
          border: none;
          font-weight: bold;
          padding: 10px 20px;
          border-radius: 10px;
          transition: all 0.3s ease;
        }
        .btn-custom:hover {
          background: linear-gradient(45deg, #ffb6c1, #ff1493);
          transform: scale(1.05);
          box-shadow: 0 0 15px #ffb6c1;
        }
        .error {
          color: #ff6666;
          font-weight: bold;
          margin-top: 10px;
        }
        .success {
          color: green;
          font-weight: bold;
          margin-top: 10px;
        }
        input[type="number"] {
          width: 80px;
          padding: 6px;
          text-align: center;
          border-radius: 6px;
          border: none;
        }
        a {
          color: #ff69b4;
          text-decoration: underline;
        }
        .btn-back {
          background: #ffe4e1;
          color: #ff1493;
          padding: 8px 16px;
          border: none;
          border-radius: 8px;
          margin-top: 20px;
        }
        .btn-back:hover {
          background: #ffdde0;
        }
        @media (max-width: 768px) {
          .booking-box {
            padding: 25px;
          }
        }
      `}</style>

      <div className="container">
        <div className="booking-box mx-auto col-md-8 col-lg-6">
          <h1>Book Your Tickets</h1><br />

          <p className="concert-name">{concert.concertName}</p>
          <p><strong>Date & Time:</strong> {new Date(concert.dateTime).toLocaleString()}</p>
          <p><strong>Venue:</strong> {concert.venue}</p>
          <p><strong>Price:</strong> ₹{concert.ticketPrice}</p>
          <p><strong>Available Tickets:</strong> {concert.availableTickets}</p>

          {concert.availableTickets > 0 ? (
            <form onSubmit={handleBooking} className="mt-3">
              <div className="mb-3">
                <label htmlFor="count" className="form-label">No of Tickets:</label>
                <input
                  type="number"
                  id="count"
                  name="count"
                  min="1"
                  max="3"
                  value={count}
                  required
                  onChange={handleChange}
                />
              </div>

              <p><strong>Remaining Tickets:</strong> <span>{remaining}</span></p>
              {error && <p className="error">{error}</p>}
              {successMsg && <p className="success">{successMsg}</p>}

              <button type="submit" className="btn btn-custom" disabled={!!error}>
                Confirm Booking
              </button>
            </form>
          ) : (
            <p className="error"><strong>Sold Out!</strong></p>
          )}

          <div className="text-center">
            <button onClick={() => window.history.back()} className="btn btn-back">
              ← Back
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookConcert;
