const express = require('express');
const { registerUser, loginUser, verifyOTP, logoutUser, getMe } = require('../controllers/authController');
const validateCaptcha = require('../middleware/captchaValidation');

const router = express.Router();

router.post('/register', validateCaptcha, registerUser);
router.post('/login', validateCaptcha, loginUser);
router.post('/verify-otp', verifyOTP);
router.post('/logout', logoutUser);
router.get('/me', getMe);

module.exports = router;
