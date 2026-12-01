const express = require('express');
const router = express.Router();

const {
    addTrek,
    getAllTreks,
    updateTrek,
    deleteTrek
} = require('../controllers/trekController');

const { protect, adminOnly } = require('../middleware/authMiddleware');

// Admin Only Routes
router.post('/', protect, adminOnly, addTrek);

router.put('/:id', protect, adminOnly, updateTrek);

router.delete('/:id', protect, adminOnly, deleteTrek);

// Public Route
router.get('/', getAllTreks);

module.exports = router;


