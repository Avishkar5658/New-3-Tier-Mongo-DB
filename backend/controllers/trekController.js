const Trek = require('../models/Trek');

// Add New Trek
const addTrek = async (req, res) => {
    try {
        const trek = await Trek.create(req.body);

        res.status(201).json({
            message: 'Trek added successfully',
            trek
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Get All Treks
const getAllTreks = async (req, res) => {
    try {
        const treks = await Trek.find();

        res.status(200).json({
            count: treks.length,
            treks
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Update Trek
const updateTrek = async (req, res) => {
    try {
        const trek = await Trek.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!trek) {
            return res.status(404).json({
                message: 'Trek not found'
            });
        }

        res.status(200).json({
            message: 'Trek updated successfully',
            trek
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Delete Trek
const deleteTrek = async (req, res) => {
    try {
        const trek = await Trek.findByIdAndDelete(req.params.id);

        if (!trek) {
            return res.status(404).json({
                message: 'Trek not found'
            });
        }

        res.status(200).json({
            message: 'Trek deleted successfully'
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = {
    addTrek,
    getAllTreks,
    updateTrek,
    deleteTrek
};