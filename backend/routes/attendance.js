const express = require('express');
const router = express.Router();
const db = require('../db');

// Get all attendance records
router.get('/', (req, res) => {
  const sql = `
    SELECT a.*, e.name
    FROM attendance a
    JOIN employees e ON a.emp_id = e.emp_id
  `;

  db.query(sql, (err, results) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(results);
  });
});

// Mark attendance
router.post('/', (req, res) => {
  const { emp_id, date, status } = req.body;

  const sql = `
    INSERT INTO attendance (emp_id, date, status)
    VALUES (?, ?, ?)
  `;

  db.query(sql, [emp_id, date, status], (err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json({ message: 'Attendance marked successfully' });
  });
});

module.exports = router;