import React, { useEffect, useState } from 'react';
import Login from './Login';
import axios from 'axios';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link
} from 'react-router-dom';

// Dashboard
function Dashboard() {
  return (
    <div style={{ padding: '40px', fontFamily: 'Segoe UI, sans-serif' }}>
      <h1>ERP Lite System</h1>
      <p>Welcome to the ERP Lite Dashboard</p>

      <div
        style={{
          display: 'flex',
          gap: '20px',
          marginTop: '30px',
          flexWrap: 'wrap'
        }}
      >
        <ModuleCard
          title="Employees"
          description="Manage employee records"
          link="/employees"
        />
        <ModuleCard
          title="Attendance"
          description="Track employee attendance"
          link="/attendance"
        />
        <ModuleCard
          title="Inventory"
          description="Manage stock and items"
          link="/inventory"
        />
        <button
  onClick={() => window.location.reload()}
  style={{
    marginTop: '20px',
    padding: '10px 15px',
    backgroundColor: 'red',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer'
  }}
>
  Logout
</button>
      </div>
    </div>
  );
}

// Reusable Card
function ModuleCard({ title, description, link }) {
  return (
    <div
      style={{
        border: '1px solid #ccc',
        borderRadius: '10px',
        padding: '20px',
        width: '250px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
        backgroundColor: '#fff'
      }}
    >
      <h2>{title}</h2>
      <p>{description}</p>
      <Link to={link}>
        <button
          style={{
            marginTop: '10px',
            padding: '10px 15px',
            backgroundColor: '#2563eb',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer'
          }}
        >
          Open
        </button>
      </Link>
    </div>
  );
}

// Employees Page
function Employees() {
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    axios
      .get('http://localhost:5000/api/employees')
      .then((response) => {
        setEmployees(response.data);
      })
      .catch((error) => {
        console.error('Error fetching employees:', error);
      });
  }, []);

  return (
    <div style={{ padding: '40px', fontFamily: 'Segoe UI, sans-serif' }}>
      <h1>Employees Module</h1>

      <table
        border="1"
        cellPadding="10"
        style={{ borderCollapse: 'collapse', width: '100%', marginTop: '20px' }}
      >
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Department</th>
            <th>Designation</th>
            <th>Salary</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((emp) => (
            <tr key={emp.emp_id}>
              <td>{emp.emp_id}</td>
              <td>{emp.name}</td>
              <td>{emp.department}</td>
              <td>{emp.designation}</td>
              <td>{emp.salary}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <br />
      <Link to="/">← Back to Dashboard</Link>
    </div>
  );
}

// Placeholder Pages
function Attendance() {
  const [attendance, setAttendance] = useState([]);
  const [empId, setEmpId] = useState('');
  const [date, setDate] = useState('');
  const [status, setStatus] = useState('Present');

  const fetchAttendance = () => {
    axios
      .get('http://localhost:5000/api/attendance')
      .then((response) => {
        setAttendance(response.data);
      })
      .catch((error) => {
        console.error('Error fetching attendance:', error);
      });
  };

  useEffect(() => {
    fetchAttendance();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post('http://localhost:5000/api/attendance', {
        emp_id: empId,
        date,
        status
      });

      alert('Attendance marked successfully!');

      setEmpId('');
      setDate('');
      setStatus('Present');

      fetchAttendance();
    } catch (error) {
      console.error(error);
      alert('Failed to mark attendance');
    }
  };

  return (
    <div style={{ padding: '40px', fontFamily: 'Segoe UI, sans-serif' }}>
      <h1>Attendance Module</h1>

      <form onSubmit={handleSubmit} style={{ marginBottom: '30px' }}>
        <input
          type="number"
          placeholder="Employee ID"
          value={empId}
          onChange={(e) => setEmpId(e.target.value)}
          required
          style={{ padding: '10px', marginRight: '10px' }}
        />

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
          style={{ padding: '10px', marginRight: '10px' }}
        />

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          style={{ padding: '10px', marginRight: '10px' }}
        >
          <option value="Present">Present</option>
          <option value="Absent">Absent</option>
        </select>

        <button
          type="submit"
          style={{
            padding: '10px 15px',
            backgroundColor: '#2563eb',
            color: 'white',
            border: 'none',
            borderRadius: '5px'
          }}
        >
          Mark Attendance
        </button>
      </form>

      <table
        border="1"
        cellPadding="10"
        style={{ borderCollapse: 'collapse', width: '100%' }}
      >
        <thead>
          <tr>
            <th>ID</th>
            <th>Employee Name</th>
            <th>Date</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {attendance.map((record) => (
            <tr key={record.attendance_id}>
              <td>{record.attendance_id}</td>
              <td>{record.name}</td>
              <td>{record.date?.split('T')[0]}</td>
              <td>{record.status}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <br />
      <Link to="/">← Back to Dashboard</Link>
    </div>
  );
}

function Inventory() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    axios
      .get('http://localhost:5000/api/inventory')
      .then((response) => {
        setItems(response.data);
      })
      .catch((error) => {
        console.error('Error fetching inventory:', error);
      });
  }, []);

  return (
    <div style={{ padding: '40px', fontFamily: 'Segoe UI, sans-serif' }}>
      <h1>Inventory Module</h1>

      <table
        border="1"
        cellPadding="10"
        style={{ borderCollapse: 'collapse', width: '100%', marginTop: '20px' }}
      >
        <thead>
          <tr>
            <th>ID</th>
            <th>Item Name</th>
            <th>Quantity</th>
            <th>Reorder Level</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.item_id}>
              <td>{item.item_id}</td>
              <td>{item.item_name}</td>
              <td>{item.quantity}</td>
              <td>{item.reorder_level}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <br />
      <Link to="/">← Back to Dashboard</Link>
    </div>
  );
}

// Main App
function App() {
  const [user, setUser] = useState(null);

  // If user is not logged in, show Login page
  if (!user) {
    return <Login onLogin={setUser} />;
  }

  // If logged in, show the main application
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/employees" element={<Employees />} />
        <Route path="/attendance" element={<Attendance />} />
        <Route path="/inventory" element={<Inventory />} />
      </Routes>
    </Router>
  );
}

export default App;