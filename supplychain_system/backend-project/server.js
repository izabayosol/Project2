const express = require('express');
const cors = require('cors');
const session = require('express-session');
const dotenv = require('dotenv');
const initDB = require('./config/db');
const setupModels = require('./models');
const seedAdmin = require('./utils/seedAdmin');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
    origin: 'http://localhost:3000',
    credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(session({
    secret: process.env.SESSION_SECRET || 'supplynet_secret',
    resave: false,
    saveUninitialized: false,
    cookie: {
        secure: false, // Set to true in production with HTTPS
        httpOnly: true,
        maxAge: 24 * 60 * 60 * 1000 // 24 hours
    }
}));

// Initialize Database and Models
const startServer = async () => {
    try {
        const sequelize = await initDB();
        const { User, Supplier, Shipment, Delivery } = setupModels(sequelize);

        // Sync database (create tables)
        await sequelize.sync({ alter: true });
        console.log('Database synced successfully.');

        // Seed admin user
        await seedAdmin(User);

        // Routes
        app.use('/api/auth', require('./routes/authRoutes')(User));
        app.use('/api/suppliers', require('./routes/supplierRoutes')(Supplier));
        app.use('/api/shipments', require('./routes/shipmentRoutes')(Shipment, Supplier));
        app.use('/api/deliveries', require('./routes/deliveryRoutes')(Delivery, Shipment));
        app.use('/api/reports', require('./routes/reportRoutes')(Supplier, Shipment, Delivery));

        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    } catch (error) {
        console.error('Failed to start server:', error);
    }
};

startServer();
