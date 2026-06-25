const express = require('express');
const router = express.Router();
const db = require('../db');

// Get all inventory items
router.get('/', (req, res) => {
  db.query('SELECT * FROM inventory', (err, results) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(results);
  });
});

// Add inventory item
router.post('/', (req, res) => {
  const { item_name, quantity, reorder_level } = req.body;

  const sql = `
    INSERT INTO inventory (item_name, quantity, reorder_level)
    VALUES (?, ?, ?)
  `;

  db.query(
    sql,
    [item_name, quantity, reorder_level],
    (err, result) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.json({ message: 'Inventory item added successfully' });
    }
  );
});

// Update quantity
router.put('/:id', (req, res) => {
  const { quantity } = req.body;
  const itemId = req.params.id;

  db.query(
    'UPDATE inventory SET quantity = ? WHERE item_id = ?',
    [quantity, itemId],
    (err, result) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.json({ message: 'Inventory updated successfully' });
    }
  );
});

// Delete inventory item
router.delete('/:id', (req, res) => {
  const itemId = req.params.id;

  db.query(
    'DELETE FROM inventory WHERE item_id = ?',
    [itemId],
    (err, result) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.json({ message: 'Inventory item deleted successfully' });
    }
  );
});

module.exports = router;