const express = require('express');
const router = express.Router();
const db = require('../db');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');


const JWT_SECRET = process.env.JWT_SECRET;


router.post('/register', async (req, res) => {
try {
const { email, password } = req.body;
const hash = await bcrypt.hash(password, 12);
const result = await db.query('INSERT INTO users (email, password_hash) VALUES ($1, $2) RETURNING id, email', [email, hash]);
res.status(201).json({ user: result.rows[0] });
} catch (err) {
console.error(err);
res.status(500).json({ error: 'Registration failed' });
}
});


router.post('/login', async (req, res) => {
try {
const { email, password } = req.body;
const { rows } = await db.query('SELECT id, email, password_hash FROM users WHERE email = $1', [email]);
if (!rows[0]) return res.status(401).json({ error: 'Invalid credentials' });
const user = rows[0];
const ok = await bcrypt.compare(password, user.password_hash);
if (!ok) return res.status(401).json({ error: 'Invalid credentials' });
const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '1h' });
res.json({ token });
} catch (err) {
console.error(err);
res.status(500).json({ error: 'Login failed' });
}
});


module.exports = router;