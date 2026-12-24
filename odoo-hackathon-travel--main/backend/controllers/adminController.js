const { User, Trip, Stop, Activity } = require('../db');

exports.requireAdmin = async (req, res, next) => {
    try {
        const userId = req.headers['x-user-id'];
        if (!userId) {
            return res.status(401).json({ message: 'Admin authentication required. Please sign in as an Admin.' });
        }

        const requester = await User.findByPk(userId, { attributes: ['id', 'role'] });
        if (!requester || requester.role !== 'Admin') {
            return res.status(403).json({ message: 'Forbidden: Admin role required.' });
        }

        req.adminUser = requester;
        next();
    } catch (err) {
        res.status(500).json({ message: 'Authorization check failed', error: err.message });
    }
};

exports.getDashboardStats = async (req, res) => {
    try {
        const thirtyDaysAgo = new Date();
        thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

        const [users, trips, stops, totalActivities] = await Promise.all([
            User.findAll({
                attributes: ['id', 'name', 'email', 'role', 'avatar', 'createdAt', 'updatedAt'],
                include: [{ model: Trip, attributes: ['id'] }],
                order: [['createdAt', 'DESC']]
            }),
            Trip.findAll({
                attributes: ['id', 'totalBudget', 'createdAt']
            }),
            Stop.findAll({
                attributes: ['cityName', 'tripId']
            }),
            Activity.count()
        ]);

        const totalUsers = users.length;
        const totalTrips = trips.length;
        const activeUsers = users.filter(u => new Date(u.updatedAt) >= thirtyDaysAgo).length;
        const totalBudget = trips.reduce((sum, t) => sum + (Number(t.totalBudget) || 0), 0);

        // Compute top destination by unique trips mentioning each city
        const cityTripSets = {};
        for (const stop of stops) {
            const city = (stop.cityName || '').trim();
            if (!city) continue;
            if (!cityTripSets[city]) cityTripSets[city] = new Set();
            cityTripSets[city].add(stop.tripId);
        }

        const topDestinations = Object.entries(cityTripSets)
            .map(([cityName, tripSet]) => ({ cityName, trips: tripSet.size }))
            .sort((a, b) => b.trips - a.trips);

        const topDestination = topDestinations[0] || { cityName: 'No destinations yet', trips: 0 };

        // Build last 6 months trip growth series
        const now = new Date();
        const monthBuckets = [];
        const bucketMap = {};
        for (let i = 5; i >= 0; i--) {
            const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
            const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
            const label = d.toLocaleString('en-US', { month: 'short' });
            const bucket = { key, month: label, trips: 0 };
            monthBuckets.push(bucket);
            bucketMap[key] = bucket;
        }

        for (const trip of trips) {
            const created = new Date(trip.createdAt);
            const key = `${created.getFullYear()}-${String(created.getMonth() + 1).padStart(2, '0')}`;
            if (bucketMap[key]) {
                bucketMap[key].trips += 1;
            }
        }

        // Build user growth series (cumulative users up to each month)
        const usersGrowth = monthBuckets.map(bucket => {
            const [year, month] = bucket.key.split('-').map(Number);
            const endOfMonth = new Date(year, month, 0, 23, 59, 59, 999);
            const cumulative = users.filter(u => new Date(u.createdAt) <= endOfMonth).length;
            return { month: bucket.month, users: cumulative };
        });

        const formattedUsers = users.map(u => ({
            id: u.id,
            name: u.name,
            email: u.email,
            role: u.role,
            avatar: u.avatar,
            createdAt: u.createdAt,
            trips: u.Trips ? u.Trips.length : 0,
            status: new Date(u.updatedAt) >= thirtyDaysAgo ? 'Active' : 'Inactive'
        }));

        res.status(200).json({
            totalUsers,
            totalTrips,
            activeUsers,
            totalStops: stops.length,
            totalActivities,
            totalBudget,
            topDestination,
            tripsGrowth: monthBuckets.map(({ month, trips: count }) => ({ month, trips: count })),
            usersGrowth,
            users: formattedUsers
        });
    } catch (err) {
        res.status(500).json({ message: 'Error fetching admin analytics', error: err.message });
    }
};

exports.updateUserRole = async (req, res) => {
    try {
        const { id } = req.params;
        const { role } = req.body;
        const allowedRoles = ['Admin', 'Premium Traveler'];

        if (!allowedRoles.includes(role)) {
            return res.status(400).json({ message: `Invalid role. Allowed values: ${allowedRoles.join(', ')}` });
        }

        if (Number(id) === req.adminUser.id && role !== 'Admin') {
            return res.status(400).json({ message: 'You cannot remove your own Admin role.' });
        }

        const user = await User.findByPk(id);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        user.role = role;
        await user.save();

        res.status(200).json({
            message: 'User role updated',
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });
    } catch (err) {
        res.status(500).json({ message: 'Error updating user role', error: err.message });
    }
};

exports.deleteUser = async (req, res) => {
    try {
        const { id } = req.params;

        if (Number(id) === req.adminUser.id) {
            return res.status(400).json({ message: 'You cannot delete your own logged-in Admin account.' });
        }

        const deleted = await User.destroy({ where: { id } });
        if (!deleted) {
            return res.status(404).json({ message: 'User not found' });
        }

        res.status(200).json({ message: 'User deleted successfully' });
    } catch (err) {
        res.status(500).json({ message: 'Error deleting user', error: err.message });
    }
};
