// BookingConfirm.js
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const BookingConfirm = () => {
  const { id } = useParams(); // bookingId
  const navigate = useNavigate();
  const [booking, setBooking] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('token');

    if (!token) {
      setError('You must be logged in to view your booking.');
      return;
    }

    //  Auto download ticket
    axios
      .get(`http://localhost:3000/api/booking/confirm/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
        responseType: 'blob',
      })
      .then((res) => {
        const file = new Blob([res.data], { type: 'application/pdf' });
        const fileURL = URL.createObjectURL(file);
        const a = document.createElement('a');
        a.href = fileURL;
        a.download = 'ticket.pdf';
        a.click();
      })
      .catch((err) => {
        console.error('Error downloading PDF:', err);
      });

    axios
      .get(`http://localhost:3000/api/booking/details/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setBooking(res.data))
      .catch((err) => {
        console.error('Error loading booking details:', err);
        setError('Failed to load booking details');
      });
  }, [id]);

  const printPage = () => {
    window.print();
  };

  return (
    <div>
      <style>{`
        body {
          background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%);
          min-height: 100vh;
          margin: 0;
          padding: 0;
          font-family: 'Segoe UI', sans-serif;
        }
        .navbar-custom {
          width: 100vw;
          background: rgba(30, 60, 60, 0.18);
          backdrop-filter: blur(10px);
          color: #fff;
          padding: 18px 0;
          text-align: center;
          font-size: 1.5rem;
          font-weight: bold;
          letter-spacing: 1px;
          box-shadow: 0 2px 12px rgba(0,0,0,0.08);
          margin: 0;
          border-bottom: 1px solid rgba(255,255,255,0.10);
        }
        .main-content {
          display: flex;
          align-items: center;
          justify-content: center;
          min-height: calc(100vh - 70px);
        }
        .card-custom {
          background: rgba(255, 255, 255, 0.92);
          backdrop-filter: blur(10px);
          color: #1a3c40;
          border: none;
          border-radius: 18px;
          box-shadow: 0 8px 32px rgba(67, 233, 123, 0.18);
          max-width: 600px;
          margin: 30px auto;
          padding: 34px 28px;
          text-align: center;
        }
        .qr-img {
          margin-top: 15px;
          width: 150px;
          height: 150px;
          border-radius: 8px;
          box-shadow: 0 0 16px #38f9d744;
          background: #fff;
        }
        .title {
          font-size: 2rem;
          font-weight: bold;
          margin-bottom: 20px;
          color: #43e97b;
        }
        .info {
          font-size: 1.08rem;
          margin-bottom: 10px;
        }
        .caption {
          font-style: italic;
          margin-top: 20px;
          color: #38f9d7;
        }
        .btns {
          display: flex;
          justify-content: center;
          gap: 12px;
          margin-top: 20px;
          flex-wrap: wrap;
        }
        .btn-custom {
          background: linear-gradient(90deg, #43e97b 0%, #38f9d7 100%);
          color: #fff;
          padding: 10px 20px;
          border-radius: 10px;
          font-weight: bold;
          text-decoration: none;
          border: none;
          transition: all 0.3s ease;
          box-shadow: 0 2px 8px #38f9d733;
        }
        .btn-custom:hover {
          background: linear-gradient(90deg, #38f9d7 0%,rgb(45, 58, 50) 100%);
          color: #fff;
          transform: translateY(-2px) scale(1.04);
        }
      `}</style>

      <div className="main-content">
        <div className="card-custom">
          {error && <p className="text-warning">{error}</p>}

          {!booking && !error && <p className="text-light">Loading booking confirmation...</p>}

          {booking && (
            <>
              <div className="container">
                <h2 className="title">Booking Confirmed</h2>
                <p className="info"><strong>Name:</strong> {booking.userName}</p>
                <p className="info"><strong>Email:</strong> {booking.userEmail}</p>
                <p className="info"><strong>Concert:</strong> {booking.concertName}</p>
                <p className="info"><strong>Tickets:</strong> {booking.ticketsBooked}</p>
                {booking.qrCode && (
                  <img src={booking.qrCode} alt="QR Code" className="qr-img" />
                )}
                <div className="caption">Your ticket has been emailed & auto-downloaded. </div>

                <div className="btns">
                  <button className="btn-custom" onClick={printPage}> Print Ticket</button>
                  <button className="btn-custom" onClick={() => navigate('/concerts/retrieve_concert')}>← Back to Concerts</button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookingConfirm;
