const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');

module.exports = (Supplier) => {
    const supplierController = require('../controllers/supplierController')(Supplier);

    router.post('/', auth, supplierController.createSupplier);
    router.get('/', auth, supplierController.getSuppliers);
    router.put('/:id', auth, supplierController.updateSupplier);
    router.delete('/:id', auth, supplierController.deleteSupplier);

    return router;
};
