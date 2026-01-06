const mongoose = require('mongoose');

const EntrySchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    type: { type: String, required: true }, // trip, energy, diet...
    tag: { type: String },
    note: { type: String },
    date: { type: Date, default: Date.now },
    co2: { type: Number, required: true },
    // Store raw values dynamically or explicitly
    // Frontend sends: mode, km, vehicle, flightClass, longHaul, kwh, etc.
    // We can use a Mixed type or explicit fields. Explicit is cleaner for querying.
    km: Number,
    mode: String,
    vehicle: String,
    kwh: Number,
    details: mongoose.Schema.Types.Mixed // Catch-all for other props
}, { timestamps: true });

module.exports = mongoose.model('Entry', EntrySchema);
