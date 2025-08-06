import React, { useEffect, useState } from 'react';
import axios from 'axios';

function AdminConcertList() {
  const [concerts, setConcerts] = useState([]);

  useEffect(() => {
    axios
      .get('http://localhost:3000/api/concerts')
      .then((res) => {
        setConcerts(res.data.data || res.data); 
      })
      .catch((err) => {
        console.error('Error fetching concerts:', err);
      });
  }, []);
  return (
    <div className="overlay">
      <style
        dangerouslySetInnerHTML={{
          __html: `
          body {
            font-family: 'Inter', sans-serif;
            background: linear-gradient(135deg, #1a1a1a, #333);
            color: #fff;
            margin: 0;
          }

          .overlay {
            background: rgba(0, 0, 0, 0.85);
            min-height: 100vh;
            padding: 60px 20px;
          }

          .title {
            font-family: 'Orbitron', sans-serif;
            font-size: 3rem;
            text-align: center;
            background: linear-gradient(to right, #ffea00, #ff6f00);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            text-shadow: 3px 3px 10px rgba(0, 0, 0, 0.5);
            margin-bottom: 40px;
          }

          .concert-card {
            background-color: rgba(33, 33, 33, 0.95);
            border-radius: 16px;
            overflow: hidden;
            box-shadow: 0 6px 18px rgba(0, 0, 0, 0.5);
            transition: transform 0.3s ease;
            display: flex;
            flex-direction: column;
            height: 100%;
            width:100%;
            max-width: 450px;
          }

          .concert-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 12px 24px rgba(255, 255, 255, 0.1);
          }

          .concert-img {
            width: 100%;
            height: 220px;
            object-fit: cover;
            filter: brightness(0.85);
          }

          .card-body {
            padding: 25px;
            flex-grow: 1;
            color: #fff;
          }

          .card-body h5 {
            font-family: 'Orbitron', sans-serif;
            font-size: 1.5rem;
            color: #ffeb3b;
            margin:8px;
          }

          .card-body p {
            margin: 8px 6px;
            font-size: 0.95rem;
            color: #e0e0e0;
          }

          .card-footer {
            background: transparent;
            border-top: 1px solid rgba(255, 255, 255, 0.1);
            padding: 15px;
            text-align: center;
          }

          .btn {
            border-radius: 8px;
            font-weight: 600;
            padding: 8px 20px;
            font-size: 0.95rem;
            transition: all 0.3s ease-in-out;
            border: none;
          }

          .btn-edit {
            background: linear-gradient(135deg, #ffe600, #ff6f00);
            color: #000;
          }

          .btn-delete {
            background: linear-gradient(135deg, #f01405, #bfff49);
            color: #000;
          }

          .btn-add {
            background: linear-gradient(135deg, #fff176, #b1a00a);
            font-size: 1.1rem;
            margin-top: 30px;
            padding: 12px 25px;
            color: #000;
          }

          .btn-back {
            background: #666;
            color: #fff;
            border-radius: 8px;
            padding: 8px 20px;
            font-weight: 600;
            font-size: 0.95rem;
            border: none;
            margin-top: 30px;
            transition: all 0.3s ease-in-out;
          }

          .btn-back:hover {
            background: #555;
            cursor: pointer;
          }

          .btn:hover {
            opacity: 0.95;
            transform: scale(1.03);
            box-shadow: 0 0 12px rgba(255, 255, 255, 0.2);
          }
        `,
        }}
      />

      <div className="container">
        <h1 className="title">Upcoming Concerts</h1>

        <div className="row g-4">
          {concerts.map((concert) => {
            const id = concert._id || concert.id;
            const dateTime = concert.dateTime
              ? new Date(concert.dateTime).toLocaleString()
              : 'N/A';
            const imageUrl = concert.image
              ? `http://localhost:3000/uploads/${concert.image}`
              : 'https://via.placeholder.com/400x220?text=No+Image';

            return (
              <div className="col-md-6 col-lg-4" key={id} style={{ maxWidth: '600px' }}>
                <div className="concert-card">
                  <img
                    src={imageUrl}
                    alt="Concert"
                    className="concert-img"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = 'https://via.placeholder.com/400x220?text=Image+Missing';
                    }}
                  />
                  <div className="card-body">
                    <h5>{concert.concertName || 'Untitled Concert'}</h5>
                    <p><strong>Date & Time:</strong> {dateTime}</p>
                    <p><strong>Venue:</strong> {concert.venue || 'N/A'}</p>
                    <p><strong>Ticket Price:</strong> ₹{concert.ticketPrice != null ? concert.ticketPrice : 'N/A'}</p>
                    <p><strong>Available Tickets:</strong> {concert.availableTickets != null ? concert.availableTickets : 'N/A'}</p>
                  </div>
                  <div className="card-footer d-flex justify-content-around">
                    {console.log('Concert ID:', id)}
                    <a href={`/update_concert/${concert._id}`} className="btn btn-sm btn-edit">Edit</a>
                    <a href={`/delete_concert/${id}`} className="btn btn-sm btn-delete">Delete</a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-4">
          <a href="/admin/CreateConcert" className="btn btn-add">Add New Concert</a>
        </div>

        <div className="text-center">
          <button onClick={() => window.history.back()} className="btn btn-back">
            &larr; Back
          </button>
        </div>
      </div>
    </div>
  );
}

export default AdminConcertList;
