const express = require('express');
const router = express.Router();
const db = require('../db');

// GET all employees
router.get('/', (req, res) => {
  db.query('SELECT * FROM employees', (err, results) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(results);
  });
});

// POST add employee
router.post('/', (req, res) => {
  const { name, department, designation, salary } = req.body;

  const sql = `
    INSERT INTO employees (name, department, designation, salary)
    VALUES (?, ?, ?, ?)
  `;

  db.query(
    sql,
    [name, department, designation, salary],
    (err, result) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.json({ message: 'Employee added successfully' });
    }
  );
});

// DELETE employee
router.delete('/:id', (req, res) => {
  const empId = req.params.id;

  db.query(
    'DELETE FROM employees WHERE emp_id = ?',
    [empId],
    (err, result) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.json({ message: 'Employee deleted successfully' });
    }
  );
});

module.exports = router;