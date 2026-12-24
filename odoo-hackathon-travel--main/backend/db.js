const { Sequelize, DataTypes } = require('sequelize');
const path = require('path');

// Initialize SQLite Database
const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: path.join(__dirname, 'database.sqlite'),
    logging: false
});

// Models Definition
const User = sequelize.define('User', {
    name: { type: DataTypes.STRING, allowNull: false },
    email: { type: DataTypes.STRING, unique: true, allowNull: false },
    password: { type: DataTypes.STRING },
    role: { type: DataTypes.STRING, defaultValue: 'Premium Traveler' },
    avatar: { type: DataTypes.STRING }
});

const Trip = sequelize.define('Trip', {
    name: { type: DataTypes.STRING, allowNull: false },
    description: { type: DataTypes.STRING },
    startDate: { type: DataTypes.STRING },
    endDate: { type: DataTypes.STRING },
    totalBudget: { type: DataTypes.INTEGER, defaultValue: 0 },
    spentBudget: { type: DataTypes.INTEGER, defaultValue: 0 },
    status: { type: DataTypes.STRING, defaultValue: 'Upcoming' },
    coverImage: { type: DataTypes.STRING },
});

const Stop = sequelize.define('Stop', {
    cityName: { type: DataTypes.STRING, allowNull: false },
    code: { type: DataTypes.STRING },
    nights: { type: DataTypes.INTEGER, defaultValue: 1 },
});

const Activity = sequelize.define('Activity', {
    title: { type: DataTypes.STRING, allowNull: false },
    category: { type: DataTypes.STRING },
    cost: { type: DataTypes.INTEGER, defaultValue: 0 },
    time: { type: DataTypes.STRING },
    duration: { type: DataTypes.STRING },
    day: { type: DataTypes.INTEGER },
    location: { type: DataTypes.STRING },
    image: { type: DataTypes.STRING },
    completed: { type: DataTypes.BOOLEAN, defaultValue: false }
});

// Defining Relational Properties (One-to-Many)
User.hasMany(Trip, { foreignKey: 'userId', onDelete: 'CASCADE' });
Trip.belongsTo(User, { foreignKey: 'userId' });

Trip.hasMany(Stop, { foreignKey: 'tripId', onDelete: 'CASCADE', as: 'stops' });
Stop.belongsTo(Trip, { foreignKey: 'tripId' });

Stop.hasMany(Activity, { foreignKey: 'stopId', onDelete: 'CASCADE', as: 'activities' });
Activity.belongsTo(Stop, { foreignKey: 'stopId' });

module.exports = { sequelize, User, Trip, Stop, Activity };
