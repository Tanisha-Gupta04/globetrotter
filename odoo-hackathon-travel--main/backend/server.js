const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { sequelize } = require('./db');

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Initialize SQLite Relational Database
sequelize.sync({ alter: true }).then(() => {
    console.log('✅ SQLite Relational Database Synced!');
}).catch(err => {
    console.error('Database Sync Error:', err);
});

// Basic Route
app.get('/', (req, res) => {
    res.send('GlobeTrotter SQLite Backend API is running');
});

// Import Routes
const authRoutes = require('./routes/authRoutes');
const tripRoutes = require('./routes/tripRoutes');
const adminRoutes = require('./routes/adminRoutes');

app.use('/api/auth', authRoutes);
app.use('/api/trips', tripRoutes);
app.use('/api/admin', adminRoutes);

const PORT = 5001;

app.listen(PORT, () => {
    console.log(`🚀 Server running on http://127.0.0.1:${PORT}`);
});
