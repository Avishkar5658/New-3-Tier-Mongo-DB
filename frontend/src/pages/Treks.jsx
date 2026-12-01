
import { useState, useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'


import {
    MapPin,
    Clock,
    CalendarDays,
    Users,
    X,
    CheckCircle,
    MessageCircle,
    Search
} from 'lucide-react'

import raigad from '../assets/raigad.jpg'
import kalsubai from '../assets/kalsubai11.jpg'
import harishchandra from '../assets/harishchandra.jpg'

import './Treks.css'


// Default Treks
const initialTreks = [
    {
        id: 1,
        name: 'Rajgad Fort',
        location: 'Pune, Maharashtra',
        duration: '1 Day',
        difficulty: 'Moderate',
        date: '29 November 2026',
        price: '',
        whatsappLink: 'https://chat.whatsapp.com/KnDSbrWlxvyGHe2dLKijvZ',
        image: raigad,
        description:
            'Explore the historic capital of Chhatrapati Shivaji Maharaj and enjoy the beautiful Sahyadri views.',
    },
    {
        id: 2,
        name: 'Harishchandragad',
        location: 'Ahmednagar, Maharashtra',
        duration: '1–2 Days',
        difficulty: 'Challenging',
        date: '29 November 2026',
        price: '',
        whatsappLink: 'https://chat.whatsapp.com/KnDSbrWlxvyGHe2dLKijvZ',
        image: harishchandra,
        description:
            'Discover dramatic cliffs, ancient caves and the famous Konkan Kada viewpoint.',
    },
    {
        id: 3,
        name: 'Kalsubai Peak',
        location: 'Ahmednagar, Maharashtra',
        duration: '1 Day',
        difficulty: 'Moderate',
        date: '29 November 2026',
        price: '',
        whatsappLink: 'https://chat.whatsapp.com/KnDSbrWlxvyGHe2dLKijvZ',
        image: kalsubai,
        description:
            'Climb Maharashtra’s highest peak and experience breathtaking mountain views.',
    },
]


// Load Treks from localStorage



// Convert trek date into a Date object
const getTrekDate = (date) => {

    if (!date) return null

    if (/^\d{4}-\d{2}-\d{2}$/.test(date)) {
        return new Date(date + 'T00:00:00')
    }

    const parsedDate = new Date(date)

    return isNaN(parsedDate.getTime()) ? null : parsedDate
}


// Display date in readable format
const formatTrekDate = (date) => {

    const parsedDate = getTrekDate(date)

    if (!parsedDate) return date || 'Date not available'

    return parsedDate.toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    })
}


function Treks() {

    const location = useLocation()
    const navigate = useNavigate()
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [treks, setTreks] = useState([])

    const [searchTerm, setSearchTerm] = useState('')

    const [difficultyFilter, setDifficultyFilter] = useState('All')

    const [sortOrder, setSortOrder] = useState('soonest')


    // Selected Trek
    const [selectedTrek, setSelectedTrek] = useState(
        location.state?.selectedTrek?.id
            ? treks.find(
                (trek) => trek.id === location.state.selectedTrek.id
            ) || null
            : null
    )


    const [showBooking, setShowBooking] = useState(
        location.state?.openBooking === true
    )

    const [booking, setBooking] = useState(null)


    // Booking Form
    const [form, setForm] = useState({
        name: '',
        email: '',
        phone: '',
        date: '',
        people: '1',
    })


    // Update Treks when localStorage changes in another tab
    useEffect(() => {
        const fetchTreks = async () => {
            try {
                setLoading(true);

                const response = await fetch('http://localhost:5000/api/treks');
                const data = await response.json();

                if (!response.ok) {
                    setError(data.message || 'Unable to fetch treks');
                    return;
                }

                setTreks(
                    (data.treks || []).map(trek => ({
                        ...trek,
                        id: trek._id
                    }))
                );

            } catch (error) {
                console.error('Fetch Treks Error:', error);
                setError('Unable to connect to server');
            } finally {
                setLoading(false);
            }
        };

        fetchTreks();
    }, []);


    // Open Booking if user comes from another page
    useEffect(() => {

        if (location.state?.openBooking && location.state?.selectedTrek) {

            const trek = treks.find(
                (item) => item.id === location.state.selectedTrek.id
            )

            if (trek) {
                setSelectedTrek(trek)
                setShowBooking(true)
            }

        }

    }, [location.state, treks])


    // Handle Booking Form Changes
    const handleChange = (event) => {

        const { name, value } = event.target

        setForm((previousForm) => ({
            ...previousForm,
            [name]: value,
        }))

    }


    // Open Booking Modal
    const openBooking = (trek) => {

        setSelectedTrek(trek)

        setBooking(null)

        setForm({
            name: '',
            email: '',
            phone: '',
            date: '',
            people: '1',
        })

        setShowBooking(true)

    }


    // Close Booking Modal
    const closeBooking = () => {

        setShowBooking(false)

        setBooking(null)

    }


    // Submit Booking
    const handleSubmit = (event) => {

        event.preventDefault()

        setBooking({
            ...form,
            trek: selectedTrek.name,
            date: selectedTrek.date,
            whatsappLink: selectedTrek.whatsappLink,
            bookingId: `TV${Date.now().toString().slice(-6)}`,
        })

    }


    // Get Current Date
    const today = new Date()

    today.setHours(0, 0, 0, 0)


    // Remove Expired Treks
    const activeTreks = treks.filter((trek) => {

        const trekDate = getTrekDate(trek.date)

        if (!trekDate) return false

        trekDate.setHours(0, 0, 0, 0)

        return trekDate >= today

    })


    // Search and Difficulty Filter
    const filteredTreks = activeTreks
        .filter((trek) => {

            const matchesSearch = trek.name
                .toLowerCase()
                .includes(searchTerm.toLowerCase())

            const matchesDifficulty =
                difficultyFilter === 'All' ||
                trek.difficulty === difficultyFilter

            return matchesSearch && matchesDifficulty

        })
        .sort((a, b) => {

            const dateA = getTrekDate(a.date)
            const dateB = getTrekDate(b.date)

            if (!dateA || !dateB) return 0

            return sortOrder === 'soonest'
                ? dateA - dateB
                : dateB - dateA

        })


    return (

        <main className="treks-page">


            {/* Page Heading */}


            {/* Cinematic Hero Section */}
            <section className="trek-hero">

                <div className="trek-hero-overlay"></div>

                <div className="trek-hero-content">

                    <span className="trek-hero-tag">
                        EXPLORE • TREK • DISCOVER
                    </span>

                    <h1>
                        BEYOND THE <span>ORDINARY.</span>
                    </h1>

                    <p>
                        Discover beautiful trails, conquer mountains
                        and create unforgettable memories in the Sahyadris.
                    </p>

                    <button
                        className="trek-hero-button"
                        onClick={() =>
                            document.getElementById('trek-filters')
                                ?.scrollIntoView({ behavior: 'smooth' })
                        }
                    >
                        Explore Treks <span>→</span>
                    </button>

                </div>

                <div className="trek-hero-bottom">
                    <span>YOUR NEXT ADVENTURE STARTS HERE</span>
                    <span>SAHYADRI MOUNTAINS · MAHARASHTRA</span>
                </div>

            </section>



            {/* Search and Filters */}

            <section className="trek-filters" id="trek-filters">

                <div className="trek-search">

                    <Search size={20} />

                    <input
                        type="text"
                        placeholder="Search your favourite trek..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />

                </div>


                <select
                    value={difficultyFilter}
                    onChange={(e) => setDifficultyFilter(e.target.value)}
                >

                    <option value="All">
                        All Difficulties
                    </option>

                    <option value="Easy">
                        Easy
                    </option>

                    <option value="Moderate">
                        Moderate
                    </option>

                    <option value="Challenging">
                        Challenging
                    </option>

                </select>


                <select
                    value={sortOrder}
                    onChange={(e) => setSortOrder(e.target.value)}
                >

                    <option value="soonest">
                        Soonest First
                    </option>

                    <option value="latest">
                        Latest First
                    </option>

                </select>

            </section>


            {/* Trek Cards */}

            <section className="schedule-grid">

                {filteredTreks.length > 0 ? (

                    filteredTreks.map((trek) => (

                        <article
                            className={`schedule-card ${selectedTrek?.id === trek.id
                                ? 'selected-trek'
                                : ''
                                }`}
                            key={trek.id}
                        >

                            <div className="schedule-image-wrapper">

                                <img
                                    src={trek.image}
                                    alt={trek.name}
                                />

                                {selectedTrek?.id === trek.id && (

                                    <span className="selected-badge">
                                        Selected Trek
                                    </span>

                                )}

                            </div>


                            <div className="schedule-content">

                                <span className="difficulty-badge">
                                    {trek.difficulty}
                                </span>

                                <h2>{trek.name}</h2>


                                <p className="schedule-location">

                                    <MapPin size={16} />

                                    {trek.location}

                                </p>


                                <p className="schedule-description">
                                    {trek.description}
                                </p>


                                <div className="schedule-duration">

                                    <Clock size={17} />

                                    <span>{trek.duration}</span>

                                </div>


                                {/* Trek Date */}

                                <div className="schedule-duration">

                                    <CalendarDays size={17} />

                                    <span>
                                        {formatTrekDate(trek.date)}
                                    </span>

                                </div>


                                {/* Trek Price */}

                                {trek.price && (

                                    <div className="schedule-duration">

                                        <span>
                                            ₹{trek.price} / person
                                        </span>

                                    </div>

                                )}


                                <button
                                    className="schedule-book-button"
                                    onClick={() => navigate('/booking', {
                                        state: { trek }
                                    })}
                                >
                                    Book This Trek
                                </button>

                            </div>

                        </article>

                    ))

                ) : (

                    <div className="no-treks-found">

                        <h2>No Treks Found!</h2>

                        <p>
                            Sorry, we couldn't find any trek matching your search.
                        </p>

                        <button
                            onClick={() => {

                                setSearchTerm('')
                                setDifficultyFilter('All')

                            }}
                        >
                            Clear Filters
                        </button>

                    </div>

                )}

            </section>


            {/* Booking Modal */}

            {showBooking && selectedTrek && (

                <div
                    className="booking-modal-backdrop"
                    onClick={closeBooking}
                >

                    <section
                        className="booking-modal"
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="booking-title"
                        onClick={(event) => event.stopPropagation()}
                    >

                        <button
                            type="button"
                            className="modal-close"
                            onClick={closeBooking}
                            aria-label="Close booking form"
                        >

                            <X size={22} />

                        </button>


                        {booking ? (

                            /* Booking Confirmation */

                            <div className="booking-confirmation">

                                <CheckCircle
                                    size={54}
                                    color="#237443"
                                />

                                <h2>
                                    Booking Request Received!
                                </h2>

                                <p>
                                    Thank you, {booking.name}.
                                </p>


                                <div className="confirmation-details">

                                    <p>
                                        <strong>Reference:</strong>
                                        {' '}{booking.bookingId}
                                    </p>

                                    <p>
                                        <strong>Trek:</strong>
                                        {' '}{booking.trek}
                                    </p>

                                    <p>
                                        <strong>People:</strong>
                                        {' '}{booking.people}
                                    </p>

                                    <p>
                                        <strong>Phone:</strong>
                                        {' '}{booking.phone}
                                    </p>

                                    <p>
                                        <strong>Email:</strong>
                                        {' '}{booking.email}
                                    </p>

                                </div>


                                {booking.whatsappLink && (

                                    <div className="confirmation-whatsapp">

                                        <h3>
                                            Join Your Trek WhatsApp Group!
                                        </h3>

                                        <p>
                                            Join the official {booking.trek} group
                                            to receive trek updates and important information.
                                        </p>

                                        <a
                                            href={booking.whatsappLink}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="whatsapp-join"
                                        >

                                            <MessageCircle size={19} />

                                            Join WhatsApp Group

                                        </a>

                                    </div>

                                )}


                                <p className="demo-note">
                                    This is a demo confirmation. No booking has been
                                    saved to a server or confirmed with an organizer.
                                </p>


                                <button
                                    className="schedule-book-button"
                                    onClick={closeBooking}
                                >
                                    Done
                                </button>

                            </div>

                        ) : (

                            /* Booking Form */

                            <>

                                <p className="treks-eyebrow">
                                    YOUR NEXT ADVENTURE
                                </p>

                                <h2 id="booking-title">
                                    Book {selectedTrek.name}
                                </h2>

                                <p className="modal-subtitle">
                                    Enter your details to submit a booking request.
                                </p>


                                <form
                                    className="schedule-booking-form"
                                    onSubmit={handleSubmit}
                                >

                                    <label htmlFor="booking-name">
                                        Full Name
                                    </label>

                                    <input
                                        id="booking-name"
                                        name="name"
                                        value={form.name}
                                        onChange={handleChange}
                                        placeholder="Enter your full name"
                                        required
                                    />


                                    <label htmlFor="booking-email">
                                        Email Address
                                    </label>

                                    <input
                                        id="booking-email"
                                        name="email"
                                        type="email"
                                        value={form.email}
                                        onChange={handleChange}
                                        placeholder="you@example.com"
                                        required
                                    />


                                    <label htmlFor="booking-phone">
                                        Phone Number
                                    </label>

                                    <input
                                        id="booking-phone"
                                        name="phone"
                                        type="tel"
                                        value={form.phone}
                                        onChange={handleChange}
                                        placeholder="10-digit Indian mobile number"
                                        pattern="[6-9][0-9]{9}"
                                        maxLength={10}
                                        title="Enter a valid 10-digit Indian mobile number"
                                        required
                                    />


                                    <div className="modal-form-row">

                                        <div>

                                            <label htmlFor="booking-people">
                                                <Users size={15} />
                                                People
                                            </label>

                                            <input
                                                id="booking-people"
                                                name="people"
                                                type="number"
                                                min="1"
                                                step="1"
                                                placeholder="Enter number of people"
                                                value={form.people}
                                                onChange={handleChange}
                                                required
                                            />

                                        </div>

                                    </div>


                                    <button
                                        type="submit"
                                        className="schedule-book-button"
                                    >
                                        Submit Booking Request
                                    </button>

                                </form>

                            </>

                        )}

                    </section>

                </div>

            )}

        </main>

    )

}

export default Treks
