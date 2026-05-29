const express = require('express');
const router = express.Router();

module.exports = (User) => {
    const authController = require('../controllers/authController')(User);

    router.post('/login', authController.login);
    router.post('/logout', authController.logout);
    router.get('/status', authController.checkStatus);

    return router;
};
