const { Trip, Stop, Activity } = require('../db');

exports.createTrip = async (req, res) => {
    try {
        const { userId, name, description, startDate, endDate, totalBudget, coverImage, stops } = req.body;

        const trip = await Trip.create({
            userId,
            name,
            description,
            startDate,
            endDate,
            totalBudget: Number(totalBudget) || 180000,
            coverImage
        });

        // Create associated stops and activities
        if (stops && stops.length > 0) {
            for (let stopData of stops) {
                const stop = await Stop.create({
                    tripId: trip.id,
                    cityName: stopData.cityName,
                    code: stopData.code,
                    nights: stopData.nights || 3
                });

                if (stopData.activities && stopData.activities.length > 0) {
                    for (let act of stopData.activities) {
                        await Activity.create({
                            stopId: stop.id,
                            title: act.title,
                            category: act.category,
                            cost: act.cost,
                            time: act.time,
                            duration: act.duration,
                            day: act.day,
                            location: act.location,
                            image: act.image
                        });
                    }
                }
            }
        }

        const createdTrip = await Trip.findByPk(trip.id, {
            include: [{ model: Stop, as: 'stops', include: [{ model: Activity, as: 'activities' }] }]
        });

        res.status(201).json(createdTrip);
    } catch (err) {
        res.status(500).json({ message: 'Error creating trip', error: err.message });
    }
};

exports.getUserTrips = async (req, res) => {
    try {
        const { userId } = req.params;
        const trips = await Trip.findAll({
            where: { userId },
            include: [{
                model: Stop,
                as: 'stops',
                include: [{ model: Activity, as: 'activities' }]
            }],
            order: [['createdAt', 'DESC']]
        });
        res.status(200).json(trips);
    } catch (err) {
        res.status(500).json({ message: 'Error fetching trips', error: err.message });
    }
};

exports.updateTrip = async (req, res) => {
    try {
        const { id } = req.params;
        await Trip.update(req.body, { where: { id } });
        res.status(200).json({ message: 'Trip updated' });
    } catch (err) {
        res.status(500).json({ message: 'Error updating trip', error: err.message });
    }
};

exports.deleteTrip = async (req, res) => {
    try {
        const { id } = req.params;
        await Trip.destroy({ where: { id } });
        res.status(200).json({ message: 'Trip deleted' });
    } catch (err) {
        res.status(500).json({ message: 'Error deleting trip', error: err.message });
    }
};
