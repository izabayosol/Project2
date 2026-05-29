const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');

module.exports = (Delivery, Shipment) => {
    const deliveryController = require('../controllers/deliveryController')(Delivery, Shipment);

    router.post('/', auth, deliveryController.createDelivery);
    router.get('/', auth, deliveryController.getDeliveries);
    router.put('/:id', auth, deliveryController.updateDelivery);
    router.delete('/:id', auth, deliveryController.deleteDelivery);

    return router;
};
