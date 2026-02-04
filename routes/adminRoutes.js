const express = require('express');
const router = express.Router();
const { loginAdmin } = require('../controllers/adminController');
const { check } = require('express-validator');

// @route   POST /api/admin/login
// @desc    Authenticate admin & get token
// @access  Public
router.post('/login', [
    check('username', 'Username is required').not().isEmpty(),
    check('password', 'Password is required').exists()
], loginAdmin);

module.exports = router;