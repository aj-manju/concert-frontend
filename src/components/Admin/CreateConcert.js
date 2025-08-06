import React, { useState } from 'react';
import axios from 'axios';

const CreateConcert = () => {
  const [concertData, setConcertData] = useState({
    concertName: '',
    dateTime: '',
    venue: '',
    ticketPrice: '',
    availableTickets: ''
  });

  const [imageFile, setImageFile] = useState(null);
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setConcertData({ ...concertData, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    setImageFile(e.target.files[0]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append('concertName', concertData.concertName);
    formData.append('dateTime', concertData.dateTime);
    formData.append('venue', concertData.venue);
    formData.append('ticketPrice', concertData.ticketPrice);
    formData.append('availableTickets', concertData.availableTickets);
    formData.append('image', imageFile);

    const token = localStorage.getItem('token'); // ✅ Get JWT token

    axios.post('http://localhost:3000/api/concerts', formData, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'multipart/form-data'
      }
    })
      .then((response) => {
        setMessage('🎉 Concert Created Successfully!');
        setConcertData({
          concertName: '',
          dateTime: '',
          venue: '',
          ticketPrice: '',
          availableTickets: ''
        });
        setImageFile(null);
      })
      .catch((error) => {
        setMessage('❌ Error: ' + (error.response?.data?.message || error.message));
      });
  };

  return (
    <div className="form-wrapper">
      <style>{`
        body {
          background: linear-gradient(135deg, #f48fb1 0%, #ffffff 100%);
          margin: 0;
          font-family: 'Segoe UI', sans-serif;
        }
        .form-wrapper {
          max-width: 500px;
          margin: 50px auto;
          padding: 30px;
          border-radius: 15px;
          box-shadow: 0 0 20px rgba(0, 0, 0, 0.15);
          background: linear-gradient(135deg, #fce4ec 0%, #ffffff 100%);
        }
        .form-wrapper h2 {
          text-align: center;
          margin-bottom: 20px;
          font-weight: bold;
          color: #c2185b;
        }
        .form-wrapper label {
          font-weight: 500;
          margin-bottom: 5px;
          display: block;
        }
        .form-wrapper input,
        .form-wrapper button {
          width: 100%;
          margin-bottom: 15px;
          padding: 10px;
          border-radius: 8px;
          border: 1px solid #ccc;
        }
        .form-wrapper button {
          background-color: #c2185b;
          color: white;
          border: none;
          transition: 0.3s ease;
        }
        .form-wrapper button:hover {
          background-color: #880e4f;
        }
        .preview-img {
          width: 100%;
          max-height: 200px;
          object-fit: contain;
          margin-top: 10px;
          border-radius: 8px;
        }
        .alert {
          font-size: 0.95rem;
          text-align: center;
        }
      `}</style>

      <h2>Create Concert</h2>

      {message && <div className="alert alert-info">{message}</div>}

      <form onSubmit={handleSubmit} encType="multipart/form-data">
        <label>Concert Name</label>
        <input
          type="text"
          name="concertName"
          value={concertData.concertName}
          onChange={handleChange}
          required
        />

        <label>Date & Time</label>
        <input
          type="datetime-local"
          name="dateTime"
          value={concertData.dateTime}
          onChange={handleChange}
          required
        />

        <label>Venue</label>
        <input
          type="text"
          name="venue"
          value={concertData.venue}
          onChange={handleChange}
          required
        />

        <label>Ticket Price</label>
        <input
          type="number"
          name="ticketPrice"
          value={concertData.ticketPrice}
          onChange={handleChange}
          required
        />

        <label>Available Tickets</label>
        <input
          type="number"
          name="availableTickets"
          value={concertData.availableTickets}
          onChange={handleChange}
          required
        />

        <label>Concert Image</label>
        <input
          type="file"
          accept="image/*"
          onChange={handleImageChange}
          required
        />

        {imageFile && (
          <img
            src={URL.createObjectURL(imageFile)}
            alt="Preview"
            className="preview-img"
          />
        )}

        <button type="submit">Create Concert</button>
      </form>
    </div>
  );
};

export default CreateConcert;
