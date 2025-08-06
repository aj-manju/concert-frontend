import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const UpdateConcert = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    concertName: '',
    dateTime: '',
    venue: '',
    ticketPrice: 0,
    availableTickets: 0,
  });

  const [image, setImage] = useState(null);
  const [currentImageUrl, setCurrentImageUrl] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('token');
    console.log(" Token in React:", token); 

    fetch(`http://localhost:3000/api/concerts/id/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then(res => res.json())
      .then(data => {
        if (data && data.concert) {
          const {
            concertName,
            dateTime,
            venue,
            ticketPrice,
            availableTickets,
            imageUrl,
          } = data.concert;

          setFormData({
            concertName,
            dateTime: new Date(dateTime).toISOString().slice(0, 16),
            venue,
            ticketPrice,
            availableTickets,
          });

          if (imageUrl) {
            setCurrentImageUrl(`http://localhost:3000/${imageUrl}`);
          }
        } else {
          setMessage('Concert not found.');
        }
      })
      .catch(err => {
        console.error(' Error:', err);
        setMessage('Failed to load concert data.');
      });
  }, [id]);

  const handleChange = e => {
    const { name, value, type } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'number' ? Number(value) : value,
    });
  };

  const handleFileChange = e => {
    setImage(e.target.files[0]);
  };

  const handleSubmit = e => {
    e.preventDefault();

    const token = localStorage.getItem('token');
    console.log(" Token in React:", token); 

    const form = new FormData();
    Object.entries(formData).forEach(([key, value]) => {
      form.append(key, value);
    });

    if (image) {
      form.append('image', image);
    }

    fetch(`http://localhost:3000/api/concerts/${id}`, {
      method: 'PUT',
      body: form,
      headers: {
        Authorization: `Bearer ${token}`
      },
    })
      .then(res => {
        if (!res.ok) throw new Error('Update failed');
        return res.json();
      })
      .then(data => {
        alert('🎉 Concert updated successfully!');
        navigate('/admin/concerts');
      })
      .catch(err => {
        console.error(" Error updating concert:", err);
        alert(' Error updating concert');
      });
  };

  return (
    <div className="update-container">
      <style>{`
        body {
          background-color: #f5f7fa;
        }

        .update-container {
          max-width: 700px;
          margin: 60px auto;
          padding: 35px;
          background: #ffffff;
          border-radius: 12px;
          color: #333;
          font-family: 'Segoe UI', sans-serif;
          box-shadow: 0 0 20px rgba(0, 0, 0, 0.1);
        }

        h2 {
          text-align: center;
          color: #004080;
          margin-bottom: 30px;
        }

        label {
          font-weight: 600;
          margin-bottom: 8px;
          display: block;
          color: #333;
        }

        input[type="text"],
        input[type="number"],
        input[type="datetime-local"],
        input[type="file"] {
          width: 100%;
          padding: 10px 12px;
          margin-bottom: 20px;
          border: 1px solid #ccc;
          border-radius: 6px;
          background-color: #fdfdfd;
        }

        .buttons {
          display: flex;
          justify-content: center;
          gap: 20px;
          margin-top: 20px;
        }

        .btn {
          padding: 10px 24px;
          font-weight: 600;
          font-size: 15px;
          border: none;
          border-radius: 6px;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .btn-update {
          background-color: #007bff;
          color: white;
        }

        .btn-update:hover {
          background-color: #0056b3;
        }

        .btn-cancel {
          background-color: #6c757d;
          color: white;
        }

        .btn-cancel:hover {
          background-color: #5a6268;
        }

        .current-image {
          text-align: center;
          margin-top: 15px;
        }

        .current-image img {
          width: 100%;
          max-width: 320px;
          border-radius: 10px;
          margin-top: 10px;
        }

        .alert {
          background-color: #ffefc1;
          padding: 10px;
          color: #856404;
          border: 1px solid #ffeeba;
          margin-bottom: 20px;
          border-radius: 6px;
        }
      `}</style>

      <h2>🎶 Update Concert</h2>
      {message && <div className="alert">{message}</div>}

      <form onSubmit={handleSubmit}>
        <label>Concert Name</label>
        <input
          type="text"
          name="concertName"
          value={formData.concertName}
          onChange={handleChange}
          required
        />

        <label>Date & Time</label>
        <input
          type="datetime-local"
          name="dateTime"
          value={formData.dateTime}
          onChange={handleChange}
          required
        />

        <label>Venue</label>
        <input
          type="text"
          name="venue"
          value={formData.venue}
          onChange={handleChange}
          required
        />

        <label>Ticket Price (₹)</label>
        <input
          type="number"
          name="ticketPrice"
          value={formData.ticketPrice}
          onChange={handleChange}
          required
        />

        <label>Available Tickets</label>
        <input
          type="number"
          name="availableTickets"
          value={formData.availableTickets}
          onChange={handleChange}
          required
        />

        <label>Upload New Image</label>
        <input type="file" onChange={handleFileChange} />

        {currentImageUrl && (
          <div className="current-image">
            <p>Current Image:</p>
            <img
              src={`${currentImageUrl}?t=${Date.now()}`}
              alt="Current Concert"
            />
          </div>
        )}

        <div className="buttons">
          <button type="submit" className="btn btn-update">Update</button>
          <button type="button" className="btn btn-cancel" onClick={() => navigate(-1)}>Cancel</button>
        </div>
      </form>
    </div>
  );
};

export default UpdateConcert;
