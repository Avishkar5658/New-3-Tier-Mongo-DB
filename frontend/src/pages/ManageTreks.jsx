
import React, { useState, useEffect } from 'react'

import {
    Mountain,
    CalendarDays,
    CheckCircle2,
    Plus,
    X,
    MapPin,
    ShieldCheck,
    ImagePlus,
    Pencil,
    Trash2
} from 'lucide-react'

import './ManageTreks.css'

function ManageTreks() {

    const [showForm, setShowForm] = useState(false)
    const [savedTreks, setSavedTreks] = useState([])
    const [editingId, setEditingId] = useState(null)

    const emptyTrekData = {
        name: '',
        location: '',
        date: '',
        duration: '',
        difficulty: '',
        price: '',
        image: '',
        description: '',
        whatsappLink: ''
    }

    const [trekData, setTrekData] = useState(emptyTrekData)

    // Fetch All Treks From MongoDB
    const fetchTreks = async () => {
        try {
            const response = await fetch(
                'http://localhost:5000/api/treks'
            )

            const data = await response.json()

            if (!response.ok) {
                console.error(data.message || 'Unable to fetch treks')
                return
            }

            setSavedTreks(
                (data.treks || []).map(trek => ({
                    ...trek,
                    id: trek._id
                }))
            )

        } catch (error) {
            console.error('Error fetching treks:', error)
        }
    }

    useEffect(() => {
        fetchTreks()
    }, [])

    // Handle Form Input Changes
    const handleChange = (e) => {
        setTrekData({
            ...trekData,
            [e.target.name]: e.target.value
        })
    }

    // Add or Update Trek
    const handleSubmit = async (e) => {
        e.preventDefault()

        try {
            const token = localStorage.getItem('trekvista-token')

            const url = editingId !== null
                ? `http://localhost:5000/api/treks/${editingId}`
                : 'http://localhost:5000/api/treks'

            const response = await fetch(url, {
                method: editingId !== null ? 'PUT' : 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify(trekData)
            })

            const data = await response.json()

            if (!response.ok) {
                alert(data.message || 'Unable to save trek')
                return
            }

            await fetchTreks()

            alert(
                editingId !== null
                    ? 'Trek Updated Successfully!'
                    : 'New Trek Added Successfully!'
            )

            setTrekData(emptyTrekData)
            setEditingId(null)
            setShowForm(false)

        } catch (error) {
            console.error('Save Trek Error:', error)
            alert('Unable to connect to server')
        }
    }

    // Open Edit Form
    const handleEdit = (trek) => {

        setTrekData({
            name: trek.name || '',
            location: trek.location || '',
            date: trek.date ? String(trek.date).slice(0, 10) : '',
            duration: trek.duration || '',
            difficulty: trek.difficulty || '',
            price: trek.price || '',
            image: trek.image || '',
            description: trek.description || '',
            whatsappLink: trek.whatsappLink || ''
        })

        setEditingId(trek._id || trek.id)
        setShowForm(true)

        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        })
    }

    // Delete Trek
    const handleDelete = async (id) => {

        const confirmDelete = window.confirm(
            'Are you sure you want to delete this trek?'
        )

        if (!confirmDelete) return

        try {
            const token = localStorage.getItem('trekvista-token')

            const response = await fetch(
                `http://localhost:5000/api/treks/${id}`,
                {
                    method: 'DELETE',
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            )

            const data = await response.json()

            if (!response.ok) {
                alert(data.message || 'Unable to delete trek')
                return
            }

            await fetchTreks()

            alert('Trek Deleted Successfully!')

        } catch (error) {
            console.error('Delete Trek Error:', error)
            alert('Unable to connect to server')
        }
    }

    // Open New Trek Form
    const handleAddNew = () => {
        setTrekData(emptyTrekData)
        setEditingId(null)
        setShowForm(true)
    }

    // Close Form
    const handleCloseForm = () => {
        setTrekData(emptyTrekData)
        setEditingId(null)
        setShowForm(false)
    }

    // Calculate Trek Statistics
    const today = new Date()
    today.setHours(0, 0, 0, 0)

    const upcomingTreks = savedTreks.filter((trek) => {
        const trekDate = new Date(trek.date + 'T00:00:00')
        return trek.date && trekDate >= today
    })

    const completedTreks = savedTreks.filter((trek) => {
        const trekDate = new Date(trek.date + 'T00:00:00')
        return trek.date && trekDate < today
    })

    return (

        <div className="manage-treks">

            {/* Admin Welcome Header */}

            <div className="admin-welcome">

                <div className="admin-welcome-content">

                    <span className="admin-eyebrow">
                        <ShieldCheck size={15} />
                        ADMINISTRATION
                    </span>

                    <h1>Welcome to Admin Panel</h1>

                    <p>
                        Manage your trekking adventures, schedules
                        and upcoming experiences.
                    </p>

                </div>

                <div className="admin-profile">

                    <div className="admin-avatar">A</div>

                    <div>
                        <h4>Administrator</h4>
                        <span>Super Admin</span>
                    </div>

                </div>

            </div>

            {/* Dashboard Heading */}

            <div className="manage-page-heading">

                <div>
                    <h2>Dashboard Overview</h2>
                    <p>Here's what's happening with TrekVista.</p>
                </div>

                <button
                    className="admin-add-button"
                    onClick={handleAddNew}
                >
                    <Plus size={19} />
                    Add New Trek
                </button>

            </div>

            {/* Dashboard Statistics */}

            <div className="admin-stats">

                <div className="admin-stat-card">

                    <div className="stat-icon green-icon">
                        <Mountain size={23} />
                    </div>

                    <div>
                        <span>Total Treks</span>
                        <h3>{savedTreks.length}</h3>
                        <p>All trekking schedules</p>
                    </div>

                </div>

                <div className="admin-stat-card">

                    <div className="stat-icon orange-icon">
                        <CalendarDays size={23} />
                    </div>

                    <div>
                        <span>Upcoming Treks</span>
                        <h3>{upcomingTreks.length}</h3>
                        <p>Scheduled adventures</p>
                    </div>

                </div>

                <div className="admin-stat-card">

                    <div className="stat-icon blue-icon">
                        <CheckCircle2 size={23} />
                    </div>

                    <div>
                        <span>Completed Treks</span>
                        <h3>{completedTreks.length}</h3>
                        <p>Past trekking events</p>
                    </div>

                </div>

            </div>

            {/* Trek Management */}

            <div className="admin-management">

                <div className="management-heading">

                    <div>
                        <h2>Trek Management</h2>

                        <p>
                            Create and manage all your trekking events
                            from one place.
                        </p>
                    </div>

                    <span className="management-count">
                        {savedTreks.length} Treks
                    </span>

                </div>

                {/* Add / Edit Trek Form */}

                {showForm && (

                    <div className="admin-form-card">

                        <div className="admin-form-heading">

                            <div>

                                <h3>
                                    {editingId !== null
                                        ? 'Edit Trek Details'
                                        : 'Add New Trek'}
                                </h3>

                                <p>
                                    Enter the details of your trekking
                                    adventure.
                                </p>

                            </div>

                            <button
                                type="button"
                                className="form-close-btn"
                                onClick={handleCloseForm}
                            >
                                <X size={20} />
                            </button>

                        </div>

                        <form
                            className="admin-trek-form"
                            onSubmit={handleSubmit}
                        >

                            {/* Trek Name */}

                            <div className="admin-input-group">

                                <label>Trek Name</label>

                                <input
                                    type="text"
                                    name="name"
                                    placeholder="e.g. Rajgad Fort Trek"
                                    value={trekData.name}
                                    onChange={handleChange}
                                    required
                                />

                            </div>

                            {/* Location */}

                            <div className="admin-input-group">

                                <label>Pick Up Location</label>

                                <input
                                    type="text"
                                    name="location"
                                    placeholder="e.g. Pune, Maharashtra"
                                    value={trekData.location}
                                    onChange={handleChange}
                                    required
                                />

                            </div>

                            {/* Trek Date */}

                            <div className="admin-input-group">

                                <label>Trek Date</label>

                                <input
                                    type="date"
                                    name="date"
                                    value={trekData.date}
                                    onChange={handleChange}
                                    required
                                />

                            </div>

                            {/* Duration */}

                            <div className="admin-input-group">

                                <label>Duration</label>

                                <input
                                    type="text"
                                    name="duration"
                                    placeholder="e.g. 1 Day / 2 Days"
                                    value={trekData.duration}
                                    onChange={handleChange}
                                    required
                                />

                            </div>

                            {/* Difficulty */}

                            <div className="admin-input-group">

                                <label>Difficulty</label>

                                <select
                                    name="difficulty"
                                    value={trekData.difficulty}
                                    onChange={handleChange}
                                    required
                                >

                                    <option value="">
                                        Select difficulty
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

                            </div>

                            {/* Price */}

                            <div className="admin-input-group">

                                <label>Price Per Person (₹)</label>

                                <input
                                    type="number"
                                    name="price"
                                    min="0"
                                    placeholder="Enter trek price"
                                    value={trekData.price}
                                    onChange={handleChange}
                                    required
                                />

                            </div>

                            {/* Image URL */}

                            <div className="admin-input-group full-input">

                                <label>Image URL</label>

                                <div className="image-input-wrapper">

                                    <ImagePlus size={19} />

                                    <input
                                        type="text"
                                        name="image"
                                        placeholder="Paste trek image URL"
                                        value={trekData.image}
                                        onChange={handleChange}
                                    />

                                </div>

                            </div>

                            {/* Description */}

                            <div className="admin-input-group full-input">

                                <label>Trek Description</label>

                                <textarea
                                    name="description"
                                    rows="4"
                                    placeholder="Write about the trek, route and experience..."
                                    value={trekData.description}
                                    onChange={handleChange}
                                    required
                                />

                            </div>

                            {/* WhatsApp Link */}

                            <div className="admin-input-group full-input">

                                <label>WhatsApp Group Link</label>

                                <input
                                    type="url"
                                    name="whatsappLink"
                                    placeholder="Paste WhatsApp group invite link"
                                    value={trekData.whatsappLink}
                                    onChange={handleChange}
                                />

                            </div>

                            {/* Form Buttons */}

                            <div className="admin-form-actions">

                                <button
                                    type="button"
                                    className="cancel-form-btn"
                                    onClick={handleCloseForm}
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    className="save-trek-btn"
                                >

                                    {editingId !== null ? (
                                        <Pencil size={17} />
                                    ) : (
                                        <Plus size={17} />
                                    )}

                                    {editingId !== null
                                        ? 'Update Trek'
                                        : 'Save Trek'}

                                </button>

                            </div>

                        </form>

                    </div>

                )}

                {/* Saved Trek Cards */}

                {savedTreks.length > 0 ? (

                    <div className="admin-trek-list">

                        {savedTreks.map((trek) => (

                            <div
                                className="admin-trek-card"
                                key={trek.id}
                            >

                                <div className="admin-trek-image">

                                    {trek.image ? (

                                        <img
                                            src={trek.image}
                                            alt={trek.name}
                                        />

                                    ) : (

                                        <Mountain size={40} />

                                    )}

                                </div>

                                <div className="admin-trek-details">

                                    <h3>{trek.name}</h3>

                                    <p>
                                        <MapPin size={15} />
                                        {trek.location}
                                    </p>

                                    <p>
                                        <CalendarDays size={15} />
                                        {trek.date}
                                    </p>

                                    <div className="admin-trek-info">

                                        <span>{trek.duration}</span>

                                        <span>{trek.difficulty}</span>

                                        <span>₹{trek.price}</span>

                                    </div>

                                    <p className="admin-trek-description">
                                        {trek.description}
                                    </p>

                                    {/* Edit and Delete Buttons */}

                                    <div className="admin-trek-actions">

                                        <button
                                            className="edit-trek-btn"
                                            onClick={() => handleEdit(trek)}
                                        >
                                            <Pencil size={16} />
                                            Edit
                                        </button>

                                        <button
                                            className="delete-trek-btn"
                                            onClick={() => handleDelete(trek._id || trek.id)}
                                        >
                                            <Trash2 size={16} />
                                            Delete
                                        </button>

                                    </div>

                                </div>

                            </div>

                        ))}

                    </div>

                ) : (

                    !showForm && (

                        <div className="admin-empty-state">

                            <div className="empty-mountain-icon">
                                <Mountain size={38} />
                            </div>

                            <h3>No Trek Schedules Yet</h3>

                            <p>
                                Your trekking adventures will appear here.
                                Start by adding your first trek.
                            </p>

                            <button onClick={handleAddNew}>
                                <Plus size={17} />
                                Add Your First Trek
                            </button>

                        </div>

                    )

                )}

            </div>

            {/* Admin Footer */}

            <div className="admin-footer">

                <span>TrekVista Admin Panel</span>

                <span>Manage your adventures with ease.</span>

            </div>

        </div>

    )
}

export default ManageTreks
