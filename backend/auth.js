
const express = require('express');
const bcrypt = require('bcrypt');
const pool = require('./db');

const router = express.Router();

 // User Registration API
router.post('/register', async (req, res) => {
    try {
        const { full_name, email, phone, password } = req.body;

        if (!full_name || !password || (!email && !phone)) {
            return res.status(400).json({
                message: 'Name, password, and email or phone are required'
            });
        }

        if (password.length < 8) {
            return res.status(400).json({
                message: 'Password must be at least 8 characters'
            });
        }

        const passwordHash = await bcrypt.hash(password, 12);

        const result = await pool.query(
            `INSERT INTO users (full_name, email, phone, password_hash)
             VALUES ($1, $2, $3, $4)
             RETURNING id, full_name, email, phone, created_at`,
            [full_name, email || null, phone || null, passwordHash]
        );

        res.status(201).json({
            message: 'Registration successful!',
            user: result.rows[0]
        });

    } catch (error) {
        if (error.code === '23505') {
            return res.status(409).json({
                message: 'Email or phone number already registered'
            });
        }

        console.error('Registration error:', error.message);
        res.status(500).json({ message: 'Server error' });
    }
});
// User Login API
router.post('/login', async (req, res) => {
    try {
        const { identifier, password } = req.body;

        if (!identifier || !password) {
            return res.status(400).json({
                message: 'Email/phone and password are required'
            });
        }

        const result = await pool.query(
            `SELECT id, full_name, email, phone, password_hash
             FROM users
             WHERE email = $1 OR phone = $1`,
            [identifier]
        );

        if (result.rows.length === 0) {
            return res.status(401).json({
                message: 'Invalid email/phone or password'
            });
        }

        const user = result.rows[0];

        const passwordMatch = await bcrypt.compare(
            password,
            user.password_hash
        );

        if (!passwordMatch) {
            return res.status(401).json({
                message: 'Invalid email/phone or password'
            });
        }

        res.json({
            message: 'Login successful!',
            user: {
                id: user.id,
                full_name: user.full_name,
                email: user.email,
                phone: user.phone
            }
        });

    } catch (error) {
        console.error('Login error:', error.message);
        res.status(500).json({
            message: 'Server error'
        });
    }
});
module.exports = router;
    
