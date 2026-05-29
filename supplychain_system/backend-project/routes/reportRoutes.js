const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');

module.exports = (Supplier, Shipment, Delivery) => {
    const reportController = require('../controllers/reportController')(Supplier, Shipment, Delivery);

    router.get('/daily', auth, reportController.dailyReport);
    router.get('/weekly', auth, reportController.weeklyReport);
    router.get('/monthly', auth, reportController.monthlyReport);
    router.get('/yearly', auth, reportController.yearlyReport);
    router.get('/custom', auth, reportController.customReport);

    return router;
};
