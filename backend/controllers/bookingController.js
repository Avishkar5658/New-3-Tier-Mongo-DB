
const Booking = require('../models/Booking');
const Trek = require('../models/Trek');

// Create Booking
const createBooking = async (req, res) => {
    try {
        const { trekId, people } = req.body;

        const trek = await Trek.findById(trekId);

        if (!trek) {
            return res.status(404).json({
                message: 'Trek not found'
            });
        }

        if (!people || people < 1) {
            return res.status(400).json({
                message: 'Invalid number of people'
            });
        }

        const booking = await Booking.create({
            user: req.user.id,
            trek: trekId,
            people,
            totalAmount: trek.price * people
        });

        res.status(201).json({
            message: 'Booking created successfully',
            booking
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Update Booking Status (Admin)
const updateBookingStatus = async (req, res) => {
    try {
        const { status } = req.body;

        if (!['Confirmed', 'Cancelled'].includes(status)) {
            return res.status(400).json({
                message: 'Invalid booking status'
            });
        }

        const booking = await Booking.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true, runValidators: true }
        );

        if (!booking) {
            return res.status(404).json({
                message: 'Booking not found'
            });
        }

        res.status(200).json({
            message: 'Booking status updated successfully',
            booking
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Get All Bookings (Admin)
const getAllBookings = async (req, res) => {
    try {
        const bookings = await Booking.find()
            .populate('user', 'name email phone')
            .populate('trek', 'name location date price')
            .sort({ createdAt: -1 });

        res.status(200).json({
            count: bookings.length,
            bookings
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Get Logged In User's Bookings
const getMyBookings = async (req, res) => {
    try {
        const bookings = await Booking.find({
            user: req.user.id
        })
            .populate('trek', 'name location date price image')
            .sort({ createdAt: -1 });

        res.status(200).json({
            count: bookings.length,
            bookings
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = {
    createBooking,
    getAllBookings,
    getMyBookings,
    updateBookingStatus
};