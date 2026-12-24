const { User } = require('../db');

exports.signup = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        let user = await User.findOne({ where: { email } });
        if (user) {
            return res.status(400).json({ message: 'User already exists' });
        }

        const role = email.toLowerCase().includes('admin') ? 'Admin' : 'Premium Traveler';
        const avatar = `https://api.dicebear.com/7.x/avataaars/svg?seed=${name}&backgroundColor=e2e8f0`;

        user = await User.create({
            name,
            email,
            password,
            role,
            avatar
        });

        res.status(201).json({ user });
    } catch (err) {
        res.status(500).json({ message: 'Server error during signup', error: err.message });
    }
};

exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ where: { email, password } });

        if (!user) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        res.status(200).json({ user });
    } catch (err) {
        res.status(500).json({ message: 'Server error during login', error: err.message });
    }
};
