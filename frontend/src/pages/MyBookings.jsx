
import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import './MyBookings.css';
const MyBookings = () => {
    const { user } = useAuth();

    const [profile, setProfile] = useState(null);
    const [error, setError] = useState('');

    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        const fetchBookings = async () => {
            try {
                const token = localStorage.getItem('trekvista-token');

                const response = await fetch(
                    'http://localhost:5000/api/bookings/my',
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                const data = await response.json();

                if (!response.ok) {
                    setError(data.message || 'Unable to fetch bookings');
                    return;
                }

                setBookings(data.bookings || []);

            } catch (error) {
                console.error('Bookings Error:', error);
                setError('Unable to fetch bookings');
            } finally {
                setLoading(false);
            }
        };

        fetchBookings();
    }, []);


    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const upcomingBookings = bookings.filter((booking) => {
        const trekDate = new Date(booking.trek?.date);
        return !isNaN(trekDate) && trekDate >= today;
    });

    const completedBookings = bookings.filter((booking) => {
        const trekDate = new Date(booking.trek?.date);
        return !isNaN(trekDate) && trekDate < today;
    });
    return (
        <div className="my-bookings-page">

            {/* Page Header */}
            <div className="bookings-header">
                <div>
                    <p className="bookings-subtitle">TREKVISTA • YOUR JOURNEY</p>
                    <h1>My Bookings</h1>
                    <p className="bookings-description">
                        Manage your trekking adventures and explore your upcoming journeys.
                    </p>
                </div>
            </div>

            {/* User Welcome */}
            <div className="booking-welcome">
                <div>
                    <h2>
                        Welcome back, {profile?.name || user?.fullName || 'Trekker'}!
                    </h2>
                    <p>Ready for your next adventure?</p>
                </div>
            </div>

            {/* Error Message */}
            {error && <p className="booking-error">{error}</p>}

            {/* Booking Summary */}

            {/* Booking Summary */}
            <div className="booking-summary">

                <div className="summary-card total-card">
                    <div className="summary-icon">▣</div>
                    <div>
                        <p>Total Bookings</p>
                        <h2>{bookings.length}</h2>
                    </div>
                    <span className="summary-label">All Adventures</span>
                </div>

                <div className="summary-card upcoming-card">
                    <div className="summary-icon">↗</div>
                    <div>
                        <p>Upcoming Treks</p>
                        <h2>{upcomingBookings.length}</h2>
                    </div>
                    <span className="summary-label">Ready to Explore</span>
                </div>

                <div className="summary-card completed-card">
                    <div className="summary-icon">✓</div>
                    <div>
                        <p>Completed Treks</p>
                        <h2>{completedBookings.length}</h2>
                    </div>
                    <span className="summary-label">Memories Made</span>
                </div>

            </div>


            {/* Bookings Section */}
            <div className="bookings-section">
                <div className="section-heading">
                    <div>
                        <h2>Your Adventures</h2>
                        <p>All your trek bookings in one place.</p>
                    </div>
                </div>

                {loading ? (
                    <div className="empty-bookings">
                        <p>Loading your bookings...</p>
                    </div>
                ) : bookings.length === 0 ? (
                    <div className="empty-bookings">
                        <h3>No Bookings Yet!</h3>
                        <p>
                            You haven't booked any treks yet.
                            Start exploring and plan your next adventure.
                        </p>
                    </div>
                ) : (
                    <div className="my-bookings-list">
                        {bookings.map((booking) => (

                            <div className="my-booking-card" key={booking._id}>

                                <div className="booking-card-image">
                                    {booking.trek?.image ? (
                                        <img
                                            src={booking.trek.image}
                                            alt={booking.trek.name}
                                        />
                                    ) : (
                                        <div className="booking-image-placeholder">
                                            <span>⛰</span>
                                            <p>TrekVista Adventure</p>
                                        </div>
                                    )}

                                    <span className={`booking-status ${booking.status?.toLowerCase()}`}>
                                        {booking.status || 'Pending'}
                                    </span>
                                </div>

                                <div className="booking-card-content">

                                    <div className="booking-card-title">
                                        <div>
                                            <span className="booking-card-tag">YOUR ADVENTURE</span>
                                            <h3>{booking.trek?.name || 'Trek'}</h3>
                                        </div>
                                    </div>

                                    <div className="booking-details-grid">

                                        <div className="booking-detail">
                                            <span>LOCATION</span>
                                            <p>📍 {booking.trek?.location || 'Not available'}</p>
                                        </div>

                                        <div className="booking-detail">
                                            <span>TREK DATE</span>
                                            <p>📅 {booking.trek?.date
                                                ? new Date(booking.trek.date).toLocaleDateString('en-IN', {
                                                    day: 'numeric',
                                                    month: 'long',
                                                    year: 'numeric'
                                                })
                                                : 'Not available'}</p>
                                        </div>

                                        <div className="booking-detail">
                                            <span>PEOPLE</span>
                                            <p>👥 {booking.people}</p>
                                        </div>

                                        <div className="booking-detail">
                                            <span>TOTAL AMOUNT</span>
                                            <p>₹{booking.totalAmount ?? 0}</p>
                                        </div>

                                    </div>

                                    <div className="booking-card-footer">
                                        <span>Booking ID: {booking._id}</span>
                                        <span>TrekVista</span>
                                    </div>

                                </div>

                            </div>

                        ))}
                    </div>
                )}
            </div>

        </div>
    );
}

export default MyBookings