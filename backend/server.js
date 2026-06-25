const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/employees', require('./routes/employees'));
app.use('/api/attendance', require('./routes/attendance'));
app.use('/api/inventory', require('./routes/inventory'));

// Test route
app.get('/', (req, res) => {
  res.send('ERP Lite Backend Running');
});

app.listen(5000, () => {
  console.log('Server running on port 5000');
});