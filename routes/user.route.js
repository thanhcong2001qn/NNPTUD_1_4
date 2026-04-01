const express = require('express');
const userController = require('../controllers/user.controller');
const authMiddleware = require('../middlewares/auth');

const router = express.Router();

// POST /register - Register new user
router.post('/register', userController.register);

// POST /login - Login and get token
router.post('/login', userController.login);

// GET /me - Get current user (require auth)
router.get('/me', authMiddleware, userController.getCurrentUser);

module.exports = router;
