const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');

module.exports = (Shipment, Supplier) => {
    const shipmentController = require('../controllers/shipmentController')(Shipment, Supplier);

    router.post('/', auth, shipmentController.createShipment);
    router.get('/', auth, shipmentController.getShipments);
    router.put('/:id', auth, shipmentController.updateShipment);
    router.delete('/:id', auth, shipmentController.deleteShipment);

    return router;
};
