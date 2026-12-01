
const express = require('express');
const router = express.Router();

const {
    registerUser,
    loginUser,
    getMe
} = require('../controllers/authController');


const { protect } = require('../middleware/authMiddleware');
// Register API
router.post('/register', registerUser);

// Login API
router.post('/login', loginUser);

router.get('/me', protect, getMe);

module.exports = router;
