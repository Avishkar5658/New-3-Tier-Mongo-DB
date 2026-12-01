
import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

import {
    CalendarDays,
    Users,
    MapPin,
    Phone,
    Mail,
    UserRound,
    CheckCircle,
    MessageCircle
} from 'lucide-react';

import { useAuth } from '../context/AuthContext';
import './Booking.css';


const Booking = () => {

    const location = useLocation();
    const navigate = useNavigate();

    const { user } = useAuth();

    const token = localStorage.getItem('trekvista-token');
    const selectedTrek = location.state?.trek || null;

    const [form, setForm] = useState({
        name: user?.fullName || '',
        email: user?.email || '',
        phone: user?.phone || '',
        trek: selectedTrek?.name || '',
        date: '',
        people: '1'
    });

    const [booking, setBooking] = useState(null);
    const [showWhatsAppPopup, setShowWhatsAppPopup] = useState(false);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await fetch(
                'http://localhost:5000/api/bookings',
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        Authorization: `Bearer ${token}`
                    },
                    body: JSON.stringify({
                        trekId: selectedTrek._id,
                        people: Number(form.people)
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                alert(data.message || 'Booking failed');
                return;
            }

            const newBooking = {
                ...form,
                bookingId: data.booking._id,
                status: data.booking.status,
                whatsappLink: selectedTrek.whatsappLink
            };

            setBooking(newBooking);
            setShowWhatsAppPopup(true);

        } catch (error) {
            console.error('Booking Error:', error);
            alert('Unable to connect to server');
        }
    };

    const handleWhatsAppJoin = () => {
        const whatsappLink = booking?.whatsappLink;

        if (whatsappLink && whatsappLink.startsWith('https://')) {
            window.open(whatsappLink, '_blank', 'noopener,noreferrer');
        } else {
            alert('WhatsApp group link is not added yet!');
        }
    };

    // Booking Success Screen
    if (booking) {
        return (
            <div className="booking-container">

                <div className="booking-success">

                    <CheckCircle size={55} color="green" />

                    <h1>Booking Successful!</h1>

                    <p>Your trek booking has been submitted successfully.</p>

                    <div className="booking-summary">

                        <h2>Booking Details</h2>

                        <p><strong>Booking ID:</strong> {booking.bookingId}</p>
                        <p><strong>Name:</strong> {booking.name}</p>
                        <p><strong>Email:</strong> {booking.email}</p>
                        <p><strong>Phone:</strong> {booking.phone}</p>
                        <p><strong>Trek:</strong> {booking.trek}</p>
                        <p><strong>People:</strong> {booking.people}</p>
                        <p><strong>Status:</strong> {booking.status}</p>

                    </div>

                    <div className="booking-success-buttons">

                        <button
                            className="whatsapp-btn"
                            onClick={handleWhatsAppJoin}
                        >
                            <MessageCircle size={19} />
                            Join WhatsApp Group
                        </button>

                        <button
                            className="home-btn"
                            onClick={() => navigate('/')}
                        >
                            Back to Home
                        </button>

                        <button
                            className="my-bookings-btn"
                            onClick={() => navigate('/my-bookings')}
                        >
                            View My Bookings
                        </button>

                    </div>

                    {showWhatsAppPopup && (
                        <div className="whatsapp-popup">

                            <div className="whatsapp-popup-content">

                                <button
                                    className="popup-close"
                                    onClick={() => setShowWhatsAppPopup(false)}
                                >
                                    ×
                                </button>

                                <MessageCircle size={42} color="#25D366" />

                                <h2>Connect on WhatsApp!</h2>

                                <p>
                                    Join our trek WhatsApp group for updates
                                    and important information.
                                </p>

                                <button
                                    className="whatsapp-btn"
                                    onClick={handleWhatsAppJoin}
                                >
                                    <MessageCircle size={18} />
                                    Join WhatsApp Group
                                </button>

                            </div>

                        </div>
                    )}

                </div>

            </div>
        );
    }

    // Booking Form
    return (

        <div className="booking-container">

            <div className="booking-form-card">

                <h1>Book Your Trek</h1>

                <p>Get ready for your next adventure with TrekVista!</p>

                <form onSubmit={handleSubmit}>

                    <div className="form-group">

                        <label>
                            <UserRound size={17} /> Full Name
                        </label>

                        <input
                            type="text"
                            name="name"
                            placeholder="Enter your full name"
                            value={form.name}
                            onChange={handleChange}
                            required
                        />

                    </div>

                    <div className="form-group">

                        <label>
                            <Mail size={17} /> Email Address
                        </label>

                        <input
                            type="email"
                            name="email"
                            placeholder="Enter your email"
                            value={form.email}
                            onChange={handleChange}
                            required
                        />

                    </div>

                    <div className="form-group">

                        <label>
                            <Phone size={17} /> Phone Number
                        </label>

                        <input
                            type="tel"
                            name="phone"
                            placeholder="Enter your phone number"
                            value={form.phone}
                            onChange={handleChange}
                            required
                        />

                    </div>

                    <div className="form-group">

                        <label>
                            <MapPin size={17} /> Select Trek
                        </label>

                        <input
                            type="text"
                            name="trek"
                            value={form.trek}
                            readOnly
                        />

                    </div>

                    <div className="form-group">

                        <label>
                            <Users size={17} /> Number of People
                        </label>

                        <input
                            type="number"
                            name="people"
                            min="1"
                            value={form.people}
                            onChange={handleChange}
                            required
                        />

                    </div>

                    <button type="submit" className="book-now-btn">
                        Confirm Booking
                    </button>

                </form>

            </div>

        </div>

    );
};

export default Booking;
