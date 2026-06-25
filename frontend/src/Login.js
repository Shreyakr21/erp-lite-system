import React, { useState } from 'react';
import axios from 'axios';

function Login({ onLogin }) {
  const [isRegister, setIsRegister] = useState(false);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('admin@erp.com');
  const [password, setPassword] = useState('admin123');
  const [role, setRole] = useState('employee');
  const [error, setError] = useState('');

  const handleLogin = async () => {
    try {
      const res = await axios.post(
        'http://localhost:5000/api/auth/login',
        { email, password }
      );

      if (res.data.success) {
        onLogin(res.data.user);
      } else {
        setError('Invalid credentials');
      }
    } catch (err) {
      setError('Login failed');
    }
  };

  const handleRegister = async () => {
    try {
      const res = await axios.post(
        'http://localhost:5000/api/auth/register',
        {
          name,
          email,
          password,
          role
        }
      );

      if (res.data.success) {
        alert('Account created successfully!');
        setIsRegister(false);
        setError('');
      }
    } catch (err) {
      setError('Registration failed');
    }
  };

  return (
    <div
      style={{
        padding: '50px',
        maxWidth: '450px',
        margin: 'auto',
        fontFamily: 'Segoe UI, sans-serif'
      }}
    >
      <h1>{isRegister ? 'Create Account' : 'ERP Lite Login'}</h1>

      {isRegister && (
        <input
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={inputStyle}
        />
      )}

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        style={inputStyle}
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        style={inputStyle}
      />

      {isRegister && (
        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          style={inputStyle}
        >
          <option value="employee">Employee</option>
          <option value="admin">Admin</option>
        </select>
      )}

      <button
        onClick={isRegister ? handleRegister : handleLogin}
        style={buttonStyle}
      >
        {isRegister ? 'Create Account' : 'Login'}
      </button>

      {error && (
        <p style={{ color: 'red', marginTop: '10px' }}>{error}</p>
      )}

      <p style={{ marginTop: '20px' }}>
        {isRegister ? 'Already have an account?' : 'New user?'}
        <button
          onClick={() => {
            setIsRegister(!isRegister);
            setError('');
          }}
          style={{
            background: 'none',
            border: 'none',
            color: '#2563eb',
            cursor: 'pointer',
            marginLeft: '5px'
          }}
        >
          {isRegister ? 'Login' : 'Create Account'}
        </button>
      </p>
    </div>
  );
}

const inputStyle = {
  width: '100%',
  padding: '12px',
  marginBottom: '10px',
  fontSize: '16px'
};

const buttonStyle = {
  width: '100%',
  padding: '12px',
  backgroundColor: '#2563eb',
  color: 'white',
  border: 'none',
  fontSize: '16px',
  cursor: 'pointer'
};

export default Login;