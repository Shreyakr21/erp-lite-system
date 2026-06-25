const express = require('express');
const router = express.Router();
const db = require('../db');

// POST /api/auth/login
router.post('/login', (req, res) => {
  const { email, password } = req.body;

  const sql = 'SELECT * FROM users WHERE email = ? AND password = ?';

  db.query(sql, [email, password], (err, results) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    if (results.length > 0) {
      res.json({
        success: true,
        user: results[0]
      });
    } else {
      res.json({
        success: false,
        message: 'Invalid credentials'
      });
    }
  });
});
// POST /api/auth/register
router.post('/register', (req, res) => {
  const { name, email, password, role } = req.body;

  const sql = `
    INSERT INTO users (name, email, password, role)
    VALUES (?, ?, ?, ?)
  `;

  db.query(
    sql,
    [name, email, password, role],
    (err, result) => {
      if (err) {
        return res.status(500).json({
          success: false,
          message: 'Registration failed',
          error: err.message
        });
      }

      res.json({
        success: true,
        message: 'Account created successfully'
      });
    }
  );
});
module.exports = router;