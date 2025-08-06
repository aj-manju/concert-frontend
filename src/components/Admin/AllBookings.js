import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { FaUser, FaMusic, FaCalendarAlt, FaTicketAlt } from 'react-icons/fa';

const AllBookings = () => {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const token = localStorage.getItem('token');
        console.log("Admin Token:", token);
        const res = await axios.get('http://localhost:3000/api/admin_bookings', {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setBookings(res.data);
      } catch (err) {
        console.error('Error fetching bookings:', err);
      }
    };

    fetchBookings();
  }, []);

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4 fw-bold text-primary">All User Bookings</h2>
      <div className="table-responsive">
        <table className="table table-bordered table-striped shadow">
          <thead className="table-dark text-center">
            <tr>
              <th><FaUser /> User</th>
              <th><FaMusic /> Concert Name</th>
              <th>Image</th>
              <th><FaCalendarAlt /> Date & Time</th>
              <th><FaTicketAlt /> Tickets</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((booking) => {
              const concert = booking.concertId;
              const user = booking.userId;
              const concertDate = concert?.dateTime
                ? new Date(concert.dateTime).toLocaleDateString()
                : '';
              const concertTime = concert?.dateTime
                ? new Date(concert.dateTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                : '';

              return (
                <tr key={booking._id} className="text-center align-middle">
                  <td>
                    <strong>{user?.name || 'Unknown'}</strong>
                    <br />
                    <small className="text-muted">{user?.email || '-'}</small>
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
                          borderRadius: '8px',
                          objectFit: 'cover',
                          boxShadow: '0 2px 6px rgba(0,0,0,0.2)',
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
    </div>
  );
};

export default AllBookings;
