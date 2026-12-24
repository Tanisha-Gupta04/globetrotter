const mongoose = require('mongoose');

const tripSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    name: { type: String, required: true },
    startDate: { type: Date },
    endDate: { type: Date },
    totalBudget: { type: Number, default: 0 },
    spentBudget: { type: Number, default: 0 },
    status: { type: String, default: 'Draft' }, // Draft, Upcoming, Active, Completed
    coverImage: { type: String },
    stops: [{
        cityName: String,
        code: String,
        nights: Number,
        arrival_date: Date
    }],
    activities: [{
        title: String,
        day: Number,
        cost: Number,
        category: String,
        time: String
    }],
    packingList: [{
        item: String,
        category: String,
        packed: { type: Boolean, default: false }
    }]
}, {
    timestamps: true
});

module.exports = mongoose.model('Trip', tripSchema);
