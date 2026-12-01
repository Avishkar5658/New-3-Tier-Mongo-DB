const express = require('express');
const router = express.Router();

const {
    createBooking,
    getAllBookings,
    getMyBookings,
    updateBookingStatus
} = require('../controllers/bookingController');    


const {
    protect,
    adminOnly
} = require('../middleware/authMiddleware');

// Create Booking (Logged-in User)
router.post('/', protect, createBooking);

// Update Booking Status (Admin Only)
router.put('/:id/status', protect, adminOnly, updateBookingStatus);

// Get Logged In User's Bookings
router.get('/my', protect, getMyBookings);

// Get All Bookings (Admin Only)
router.get('/', protect, adminOnly, getAllBookings);



module.exports = router;