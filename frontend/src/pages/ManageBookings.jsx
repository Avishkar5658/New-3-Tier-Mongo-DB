
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    ArrowLeft,
    CalendarDays,
    Users
} from 'lucide-react';

import './ManageBookings.css';

function ManageBookings() {

    const navigate = useNavigate();

    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);

    // Fetch All Bookings
    const fetchBookings = async () => {
        try {
            const token = localStorage.getItem('trekvista-token');

            const response = await fetch(
                'http://localhost:5000/api/bookings',
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const data = await response.json();

            if (!response.ok) {
                console.error(data.message);
                return;
            }

            setBookings(data.bookings || []);

        } catch (error) {
            console.error('Fetch Bookings Error:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchBookings();
    }, []);

    // Approve Booking
    const handleApprove = async (bookingId) => {
        try {
            const token = localStorage.getItem('trekvista-token');

            const response = await fetch(
                `http://localhost:5000/api/bookings/${bookingId}/status`,
                {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                        Authorization: `Bearer ${token}`
                    },
                    body: JSON.stringify({
                        status: 'Confirmed'
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                alert(data.message || 'Unable to approve booking');
                return;
            }

            // Update booking in frontend
            setBookings((prevBookings) =>
                prevBookings.map((booking) =>
                    booking._id === bookingId
                        ? { ...booking, status: 'Confirmed' }
                        : booking
                )
            );

            alert('Booking confirmed successfully!');

        } catch (error) {
            console.error('Approve Booking Error:', error);
            alert('Unable to connect to server');
        }
    };

    // Booking Statistics
    const today = new Date().toDateString();

    const todayBookings = bookings.filter(
        (booking) =>
            new Date(booking.createdAt).toDateString() === today
    ).length;

    const pendingBookings = bookings.filter(
        (booking) => booking.status === 'Pending'
    ).length;

    const confirmedBookings = bookings.filter(
        (booking) => booking.status === 'Confirmed'
    ).length;

    const cancelledBookings = bookings.filter(
        (booking) => booking.status === 'Cancelled'
    ).length;

    return (
        <div className="manage-bookings-page">

            <header className="manage-bookings-header">

                <button onClick={() => navigate('/admin-dashboard')}>
                    <ArrowLeft size={18} />
                    Back to Dashboard
                </button>

                <h2>
                    <CalendarDays size={25} />
                    Manage Bookings
                </h2>

            </header>

            <main className="manage-bookings-content">

                <h1>Booking Overview</h1>
                <p>Track and manage all TrekVista bookings.</p>

                {/* Booking Statistics */}

                <div className="booking-stats">

                    <div className="booking-stat-card">
                        <CalendarDays size={28} />
                        <h3>{bookings.length}</h3>
                        <p>Total Bookings</p>
                    </div>

                    <div className="booking-stat-card">
                        <Users size={28} />
                        <h3>{todayBookings}</h3>
                        <p>Today's Bookings</p>
                    </div>

                    <div className="booking-stat-card">
                        <h3>{pendingBookings}</h3>
                        <p>Pending Bookings</p>
                    </div>

                    <div className="booking-stat-card">
                        <h3>{confirmedBookings}</h3>
                        <p>Confirmed Bookings</p>
                    </div>

                    <div className="booking-stat-card">
                        <h3>{cancelledBookings}</h3>
                        <p>Cancelled Bookings</p>
                    </div>

                </div>

                {/* All Bookings Table */}

                <div className="bookings-table-container">

                    <h2>All Trek Bookings</h2>

                    <table className="bookings-table">

                        <thead>
                            <tr>
                                <th>Sr. No.</th>
                                <th>Booking ID</th>
                                <th>User Name</th>
                                <th>Email</th>
                                <th>Phone</th>
                                <th>Trek</th>
                                <th>People</th>
                                <th>Booking Date</th>
                                <th>Status</th>
                                <th>Action</th>
                            </tr>
                        </thead>

                        <tbody>

                            {loading ? (

                                <tr>
                                    <td colSpan="10">
                                        Loading bookings...
                                    </td>
                                </tr>

                            ) : bookings.length > 0 ? (

                                bookings.map((booking, index) => (

                                    <tr key={booking._id}>

                                        <td>{index + 1}</td>

                                        <td>{booking._id}</td>

                                        <td>{booking.user?.name || 'N/A'}</td>

                                        <td>{booking.user?.email || 'N/A'}</td>

                                        <td>{booking.user?.phone || 'N/A'}</td>

                                        <td>{booking.trek?.name || 'N/A'}</td>

                                        <td>{booking.people}</td>

                                        <td>
                                            {new Date(booking.createdAt).toLocaleDateString('en-IN')}
                                        </td>

                                        <td>{booking.status}</td>

                                        <td>
                                            {booking.status === 'Pending' ? (
                                                <span
                                                    className="approve-link"
                                                    onClick={() => handleApprove(booking._id)}
                                                >
                                                    Approve
                                                </span>
                                            ) : booking.status === 'Confirmed' ? (
                                                <span className="confirmed-text">
                                                    Confirmed
                                                </span>
                                            ) : (
                                                <span className="cancelled-text">
                                                    Cancelled
                                                </span>
                                            )}
                                        </td>

                                    </tr>

                                ))

                            ) : (

                                <tr>
                                    <td colSpan="10">
                                        No bookings found.
                                    </td>
                                </tr>

                            )}

                        </tbody>

                    </table>

                </div>

            </main>

        </div>
    );
}

export default ManageBookings;
    