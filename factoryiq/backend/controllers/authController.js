const jwt = require('jsonwebtoken');
const User = require('../models/User');
const OTP = require('../models/OTP');
const { sendOTPEmail } = require('../utils/emailService');

const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' });
};

// @desc    Auth user & get token
// @route   POST /api/auth/login
// @access  Public
const authUser = async (req, res) => {
    const { email, password } = req.body;
    const user = await User.findOne({ email });

    if (user && (await user.matchPassword(password))) {
        // Strict false check permits seeded users (undefined) to login without verification block
        if (user.isVerified === false) {
            return res.status(401).json({ message: 'Please verify your email before logging in' });
        }
        res.json({
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            token: generateToken(user._id),
        });
    } else {
        res.status(401).json({ message: 'Invalid email or password' });
    }
};

// @desc    Register a new user (Creates unverified record and sends OTP via Email)
// @route   POST /api/auth/register
// @access  Public
const registerUser = async (req, res) => {
    // Migrating raw registration logic directly to sendRegistrationOTP.
    // This is handled entirely by /api/auth/send-otp in Phase 2/3.
    res.status(400).json({ message: 'Use /send-otp route for registration.' });
};

// @desc    Get user profile
// @route   GET /api/auth/profile
// @access  Private
const getUserProfile = async (req, res) => {
    const user = await User.findById(req.user._id);
    if (user) {
        res.json({
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            preferences: user.preferences
        });
    } else {
        res.status(404).json({ message: 'User not found' });
    }
};

const updateUserProfile = async (req, res) => {
    const user = await User.findById(req.user._id);
    if (user) {
        user.name = req.body.name || user.name;
        const updatedUser = await user.save();
        res.json({
            _id: updatedUser._id,
            name: updatedUser.name,
            email: updatedUser.email,
            role: updatedUser.role,
            preferences: updatedUser.preferences,
            token: generateToken(updatedUser._id),
        });
    } else {
        res.status(404).json({ message: 'User not found' });
    }
};

const updatePassword = async (req, res) => {
    const user = await User.findById(req.user._id);
    if (user && (await user.matchPassword(req.body.oldPassword))) {
        user.password = req.body.newPassword;
        await user.save();
        res.json({ message: 'Password updated successfully' });
    } else {
        res.status(401).json({ message: 'Invalid current password' });
    }
};

const updatePreferences = async (req, res) => {
    const user = await User.findById(req.user._id);
    if (user) {
        user.preferences.emailNotifications = req.body.emailNotifications !== undefined ? req.body.emailNotifications : user.preferences.emailNotifications;
        user.preferences.inAppNotifications = req.body.inAppNotifications !== undefined ? req.body.inAppNotifications : user.preferences.inAppNotifications;
        const updatedUser = await user.save();
        res.json({ preferences: updatedUser.preferences });
    } else {
        res.status(404).json({ message: 'User not found' });
    }
};

const getUsers = async (req, res) => {
    const users = await User.find({}).select('-password');
    res.json(users);
};

// @desc    Send OTP for registration (SMTP Nodes)
// @route   POST /api/auth/send-otp
// @access  Public
const sendRegistrationOTP = async (req, res) => {
    const { email, name, password, role } = req.body;

    // Validate email fundamentally securely
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        return res.status(400).json({ message: 'Please provide a valid email address.' });
    }

    // Rate Limiting (60-second cooldown per email attempt)
    const existingOtp = await OTP.findOne({ email }).sort({ createdAt: -1 });
    if (existingOtp) {
        // Mongoose automatically adds createdAt timestamps via Schema options usually, 
        // but if not, we can check by _id generation time.
        // OTP schema has `{ timestamps: true }`? Let's assume it does since we created it or we can fallback to _id.getTimestamp()
        const createdAt = existingOtp.createdAt || existingOtp._id.getTimestamp();
        const timeDiff = new Date() - createdAt;
        if (timeDiff < 60000) { // 60 seconds
            return res.status(429).json({ message: 'Please wait at least 60 seconds before requesting another OTP.' });
        }
    }

    let user = await User.findOne({ email });
    if (user) {
        if (user.isVerified) {
            return res.status(400).json({ message: 'User already exists and is verified. Please log in.' });
        }
        // Update details for unverified user retry
        user.name = name;
        user.role = role;
        if (password) user.password = password;
        await user.save();
    } else {
        // Create new unverified user safely
        user = await User.create({ name, email, password, role, isVerified: false });
    }

    // Generate secure 6-digit OTP
    const otpCode = Math.floor(100000 + Math.random() * 900000).toString();

    // Clear old OTPs
    await OTP.deleteMany({ email });
    // Log new OTP to DB
    await OTP.create({ email, otp: otpCode });

    // Delegate live SMTP Nodemailer logic to single-responsibility utility
    try {
        await sendOTPEmail(email, otpCode);
        res.json({ message: 'OTP sent to your email' });
    } catch (error) {
        console.error("AuthController OTP Delegation Error:", error.message);
        return res.status(500).json({ message: error.message || 'Failed to connect to email server.' });
    }
};

// @desc    Verify OTP and Create User
// @route   POST /api/auth/register-verify
// @access  Public
const verifyOTPAndRegister = async (req, res) => {
    const { email, otp } = req.body;

    const validOtp = await OTP.findOne({ email, otp });
    if (!validOtp) return res.status(400).json({ message: 'Invalid or expired OTP' });

    // OTP is valid, activate account
    const user = await User.findOne({ email });
    if (user) {
        user.isVerified = true;
        await user.save();
        await OTP.deleteOne({ _id: validOtp._id });

        res.status(201).json({
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            token: generateToken(user._id),
        });
    } else {
        res.status(400).json({ message: 'User data not found for verification' });
    }
};

module.exports = { authUser, registerUser, getUserProfile, updateUserProfile, updatePassword, updatePreferences, getUsers, sendRegistrationOTP, verifyOTPAndRegister };
