import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { FaMusic, FaCalendarAlt, FaTicketAlt } from 'react-icons/fa';

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const fetchMyBookings = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await axios.get('http://localhost:3000/api/bookings', {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setBookings(res.data);
      } catch (err) {
        console.error('Error fetching my bookings:', err);
      }
    };

    fetchMyBookings();
  }, []);

  return (
    <div className="container mt-4">
      <h2 className="text-center fw-bold mb-4 text-success">My Concert Bookings</h2>
      {bookings.length === 0 ? (
        <div className="alert alert-warning text-center">No bookings found.</div>
      ) : (
        <div className="table-responsive">
          <table className="table table-hover shadow rounded border">
            <thead className="table-success text-center">
              <tr>
                <th>User</th>
                <th><FaMusic /> Concert</th>
                <th>Image</th>
                <th><FaCalendarAlt /> Date & Time</th>
                <th><FaTicketAlt /> Tickets</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((booking) => {
                const user = booking.userId;
                const concert = booking.concertId;
                const concertDate = concert?.dateTime
                  ? new Date(concert.dateTime).toLocaleDateString()
                  : '';
                const concertTime = concert?.dateTime
                  ? new Date(concert.dateTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                  : '';

                return (
                  <tr key={booking._id} className="align-middle text-center">
                    <td>
                      <strong>{user?.name || 'Unknown'}</strong>
                      <br />
                      <small className="text-muted">{user?.email}</small>
                    </td>
                    <td><strong>{concert?.concertName || 'Deleted'}</strong></td>
                    <td>
                      {concert?.image ? (
                        <img
                          src={`http://localhost:3000/uploads/${concert.image}`}
                          alt="Concert"
                          style={{
                            width: '80px',
                            height: '80px',
                            borderRadius: '10px',
                            objectFit: 'cover',
                            boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
                          }}
                        />
                      ) : (
                        <span className="text-danger">No Image</span>
                      )}
                    </td>
                    <td>
                      <div>{concertDate}</div>
                      <div className="text-muted">{concertTime}</div>
                    </td>
                    <td>{booking.ticketsBooked}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default MyBookings;
