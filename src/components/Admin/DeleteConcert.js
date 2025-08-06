import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const DeleteConcert = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [concert, setConcert] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('token');
    fetch(`http://localhost:3000/api/concerts/id/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then(res => res.json())
      .then(data => {
        if (data && data.concert) {
          setConcert(data.concert);
        } else {
          setError('Concert not found');
        }
      })
      .catch(err => {
        console.error(err);
        setError('Failed to load concert details');
      });
  }, [id]);

  const handleDelete = () => {
    const token = localStorage.getItem('token');
    fetch(`http://localhost:3000/api/concerts/${id}`, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then(res => {
        if (!res.ok) throw new Error('Failed to delete');
        return res.json();
      })
      .then(() => {
        alert('🎵 Concert deleted successfully!');
        navigate('/admin/concerts');
      })
      .catch(err => {
        console.error(err);
        alert('❌ Error deleting concert');
      });
  };

  if (error) {
    return (
      <div style={{ textAlign: 'center', marginTop: '100px', color: 'red' }}>
        <h2>{error}</h2>
        <button onClick={() => navigate('/admin/concerts')}>Go Back</button>
      </div>
    );
  }

  if (!concert) return <h3 style={{ textAlign: 'center', marginTop: '100px' }}>Loading concert details...</h3>;

  return (
    <div style={{ maxWidth: '700px', margin: '60px auto', padding: '30px', background: '#fff', borderRadius: '10px', boxShadow: '0 0 15px rgba(0,0,0,0.1)' }}>
      <h2 style={{ textAlign: 'center', color: 'red' }}>⚠️ Confirm Delete</h2>
      <p style={{ textAlign: 'center' }}>Are you sure you want to delete the following concert? This action cannot be undone.</p>

      <div style={{ margin: '30px 0' }}>
        <h3>🎤 {concert.concertName}</h3>
        <p><strong>Date & Time:</strong> {new Date(concert.dateTime).toLocaleString()}</p>
        <p><strong>Venue:</strong> {concert.venue}</p>
        <p><strong>Ticket Price:</strong> ₹{concert.ticketPrice}</p>
        <p><strong>Available Tickets:</strong> {concert.availableTickets}</p>
        {concert.imageUrl && (
          <img
            src={`http://localhost:3000/${concert.imageUrl}`}
            alt="Concert"
            style={{ width: '100%', maxWidth: '500px', borderRadius: '10px', marginTop: '15px' }}
          />
        )}
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', gap: '15px' }}>
        <button
          onClick={handleDelete}
          style={{ padding: '10px 25px', backgroundColor: 'red', color: '#fff', border: 'none', borderRadius: '5px', fontWeight: 'bold' }}
        >
          Yes, Delete
        </button>
        <button
          onClick={() => navigate('/admin/concerts')}
          style={{ padding: '10px 25px', backgroundColor: 'gray', color: '#fff', border: 'none', borderRadius: '5px' }}
        >
          Cancel
        </button>
      </div>
    </div>
  );
};

export default DeleteConcert;
