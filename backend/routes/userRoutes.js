const express = require('express');
const router = express.Router();

const {
    getAllUsers,
    updateUserStatus
} = require('../controllers/userController');
const { protect, adminOnly } = require('../middleware/authMiddleware');


router.get('/', protect, adminOnly, getAllUsers);
// Update User Status
router.put('/:id/status', protect, adminOnly, updateUserStatus);

module.exports = router;