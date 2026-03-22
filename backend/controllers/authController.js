const jwt = require("jsonwebtoken");
const User = require("../models/User");

// --------------- Helper: generate JWT ---------------
const generateToken = (user) => {
    return jwt.sign(
        { id: user._id, role: user.role },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRES_IN || "7d" }
    );
};

// --------------- POST /api/auth/register ---------------
exports.register = async (req, res) => {
    try {
        const { username, email, password, role } = req.body;

        // Check required fields
        if (!username || !email || !password) {
            return res
                .status(400)
                .json({ message: "Please provide username, email, and password" });
        }

        // Check for existing user
        const existingUser = await User.findOne({
            $or: [{ email }, { username }],
        });
        if (existingUser) {
            return res
                .status(400)
                .json({ message: "User with this email or username already exists" });
        }

        // Create user (password is hashed by the pre-save hook)
        const user = await User.create({
            username,
            email,
            password,
            role: role || "student",
        });

        // Return user info + token
        res.status(201).json({
            _id: user._id,
            username: user.username,
            email: user.email,
            role: user.role,
            token: generateToken(user),
        });
    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message });
    }
};

// --------------- POST /api/auth/login ---------------
exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res
                .status(400)
                .json({ message: "Please provide email and password" });
        }

        // Find user by email
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(401).json({ message: "Invalid email or password" });
        }

        // Verify password
        const isMatch = await user.matchPassword(password);
        if (!isMatch) {
            return res.status(401).json({ message: "Invalid email or password" });
        }

        // Return user info + token
        res.json({
            _id: user._id,
            username: user.username,
            email: user.email,
            role: user.role,
            token: generateToken(user),
        });
    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message });
    }
};
