
import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { MapPin, Clock, ArrowUpRight, X } from 'lucide-react'
import { createPortal } from 'react-dom'
import raigad from '../assets/raigad.jpg'
import kalsubai from '../assets/kalsubai11.jpg'
import harishchandra from '../assets/harishchandra.jpg'

import './FeaturedTreks.css'

const treks = [
    {
        id: 1,
        name: 'Rajgad Fort',
        location: 'Pune, Maharashtra',
        duration: '1 Day',
        difficulty: 'Moderate',
        image: raigad,
        description:
            'Explore the historic capital of Chhatrapati Shivaji Maharaj surrounded by stunning Sahyadri views.',
    },
    {
        id: 2,
        name: 'Harishchandragad',
        location: 'Ahmednagar, Maharashtra',
        duration: '1–2 Days',
        difficulty: 'Challenging',
        image: harishchandra,
        description:
            'Discover dramatic cliffs, ancient caves and the unforgettable Konkan Kada viewpoint.',
    },
    {
        id: 3,
        name: 'Kalsubai Peak',
        location: 'Ahmednagar, Maharashtra',
        duration: '1 Day',
        difficulty: 'Moderate',
        image: kalsubai,
        description:
            'Climb Maharashtra’s highest peak and experience breathtaking mountain views from the summit.',
    },
]

const FeaturedTreks = () => {

    const [selectedTrek, setSelectedTrek] = useState(null)

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        date: '',
        people: '1',
    })

    const [submitted, setSubmitted] = useState(false)

    const openBooking = (trek) => {
        setFormData({
            name: '',
            email: '',
            phone: '',
            date: '',
            people: '1',
        })

        setSubmitted(false)
        setSelectedTrek(trek)
    }

    const closeBooking = () => {
        setSelectedTrek(null)
        setSubmitted(false)
    }

    const handleChange = (e) => {
        const { name, value } = e.target

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }))
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        setSubmitted(true)
    }

    return (
        <section className="featured-treks" id="featured-treks">

            <div className="featured-container">

                {/* Heading */}

                <div className="featured-heading">

                    <div className="leftbar">

                        <p className="section-eyebrow">
                            YOUR NEXT ADVENTURE
                        </p>

                        <h2 className="heading">
                            Featured <span>Treks</span>
                        </h2>

                        <p className="section-description">
                            Discover beautiful trails, explore the Sahyadris and
                            make memories that last a lifetime.
                        </p>

                    </div>

                    <Link to="/treks" className="view-all-link">
                        View All Treks <ArrowUpRight size={19} />
                    </Link>

                </div>


                {/* Trek Cards - No Booking Form Inside */}

                <div className="trek-cards">

                    {treks.map((trek) => (

                        <article className="trek-card" key={trek.id}>

                            <div className="trek-image-wrapper">

                                <img
                                    src={trek.image}
                                    alt={trek.name}
                                    className="trek-image"
                                />

                                <span className="trek-difficulty">
                                    {trek.difficulty}
                                </span>

                            </div>

                            <div className="trek-card-content">

                                <div className="trek-location">
                                    <MapPin size={16} />
                                    <span>{trek.location}</span>
                                </div>

                                <h3>{trek.name}</h3>

                                <p className="trek-description">
                                    {trek.description}
                                </p>

                                <div className="trek-card-footer">

                                    <div className="trek-duration">
                                        <Clock size={17} />
                                        <span>{trek.duration}</span>
                                    </div>

                                    <button
                                        type="button"
                                        className="trek-explore-link"
                                        onClick={() => openBooking(trek)}
                                        aria-label={`Book ${trek.name}`}
                                    >
                                        <ArrowUpRight size={20} />
                                    </button>

                                </div>

                            </div>

                        </article>

                    ))}

                </div>

            </div>







            {selectedTrek && createPortal(
                <div
                    className="booking-overlay"
                    onClick={closeBooking}
                >
                    <div
                        className="booking-modal"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button
                            type="button"
                            className="booking-close"
                            onClick={closeBooking}
                            aria-label="Close popup"
                        >
                            <X size={20} />
                        </button>

                        {!submitted ? (
                            <>
                                <div className="booking-modal-header">
                                    <p className="section-eyebrow">
                                        YOUR NEXT ADVENTURE
                                    </p>

                                    <h2>Book Your <span>Trek</span></h2>

                                    <p>
                                        Fill in your details and get ready for an
                                        unforgettable trekking experience.
                                    </p>
                                </div>

                                <div className="selected-trek-info">
                                    <img
                                        src={selectedTrek.image}
                                        alt={selectedTrek.name}
                                    />

                                    <div>
                                        <h3>{selectedTrek.name}</h3>

                                        <p>
                                            <MapPin size={15} />
                                            {selectedTrek.location}
                                        </p>

                                        <span>
                                            {selectedTrek.duration} · {selectedTrek.difficulty}
                                        </span>
                                    </div>
                                </div>

                                <form className="booking-form" onSubmit={handleSubmit}>
                                    <div className="booking-form-grid">
                                        <div className="booking-field">
                                            <label>Full Name</label>
                                            <input
                                                type="text"
                                                name="name"
                                                placeholder="Enter your full name"
                                                value={formData.name}
                                                onChange={handleChange}
                                                required
                                            />
                                        </div>

                                        <div className="booking-field">
                                            <label>Email Address</label>
                                            <input
                                                type="email"
                                                name="email"
                                                placeholder="Enter your email"
                                                value={formData.email}
                                                onChange={handleChange}
                                                required
                                            />
                                        </div>

                                        <div className="booking-field">
                                            <label>Phone Number</label>
                                            <input
                                                type="tel"
                                                name="phone"
                                                placeholder="10-digit mobile number"
                                                pattern="[0-9]{10}"
                                                value={formData.phone}
                                                onChange={handleChange}
                                                required
                                            />
                                        </div>

                                        <div className="booking-field full-width">
                                            <label>Number of Participants</label>

                                            <input
                                                type="number"
                                                name="people"
                                                placeholder="Enter number of participants"
                                                min="1"
                                                value={formData.people}
                                                onChange={handleChange}
                                                required
                                            />
                                        </div>
                                    </div>

                                    <button type="submit" className="booking-submit">
                                        Submit Booking Request
                                        <ArrowUpRight size={19} />
                                    </button>

                                    <p className="booking-note">
                                        No payment required now. Our team will contact
                                        you to confirm your booking.
                                    </p>
                                </form>
                            </>
                        ) : (
                            <div className="booking-success">
                                <div className="success-icon">✓</div>
                                <h2>Request Submitted!</h2>
                                <p>
                                    Thank you, {formData.name}! Your booking request
                                    for <strong>{selectedTrek.name}</strong> has been received.
                                </p>
                                <button
                                    type="button"
                                    className="booking-submit"
                                    onClick={closeBooking}
                                >
                                    Done
                                </button>
                            </div>
                        )}
                    </div>
                </div>,
                document.body
            )}


        </section>
    )
}

export default FeaturedTreks
