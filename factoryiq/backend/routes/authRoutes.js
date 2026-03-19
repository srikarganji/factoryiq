const express = require('express');
const router = express.Router();
const { registerUser, authUser, getUserProfile, updateUserProfile, updatePassword, updatePreferences, getUsers, sendRegistrationOTP, verifyOTPAndRegister } = require('../controllers/authController');
const { protect, admin } = require('../middleware/authMiddleware');

router.post('/register', registerUser);
router.post('/send-otp', sendRegistrationOTP);
router.post('/register-verify', verifyOTPAndRegister);
router.post('/login', authUser);

router.route('/profile').get(protect, getUserProfile).put(protect, updateUserProfile);
router.route('/password').put(protect, updatePassword);
router.route('/preferences').put(protect, updatePreferences);
router.route('/users').get(protect, admin, getUsers);

module.exports = router;
