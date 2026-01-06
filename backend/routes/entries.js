const express = require('express');
const router = express.Router();
const Entry = require('../models/Entry');
const auth = require('../middleware/auth');

// Get all entries for the logged-in user
router.get('/', auth, async (req, res) => {
    try {
        const entries = await Entry.find({ user: req.user.userId }).sort({ date: -1 });
        res.json(entries);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Add new entry
router.post('/', auth, async (req, res) => {
    try {
        // req.body contains { type, co2, date, tag, note, ...specifics }
        const newEntry = new Entry({
            ...req.body,
            user: req.user.userId // attached by auth middleware
        });

        const savedEntry = await newEntry.save();
        res.status(201).json(savedEntry);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// Delete entry
router.delete('/:id', auth, async (req, res) => {
    try {
        const entry = await Entry.findById(req.params.id);
        if (!entry) return res.status(404).json({ message: 'Not found' });

        // Ensure user owns this entry
        if (entry.user.toString() !== req.user.userId) {
            return res.status(401).json({ message: 'Not authorized' });
        }

        await Entry.findByIdAndDelete(req.params.id);
        res.json({ message: 'Entry deleted' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
