import axios from 'axios';
import React from 'react'
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Register = ({ setAuth, setRole }) => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [group, setGroup] = useState('women');
    const [role, setRoleLocal] = useState('user'); 
    const [error, setError] = useState('');
    const navigate = useNavigate();
    const handleSubmit = async (e) => {
      e.preventDefault();
      try {
        await axios.post('http://localhost:5000/api/auth/register', { username, password, group, role });
        const res = await axios.post('http://localhost:5000/api/auth/login', { username, password });
        localStorage.setItem('token', res.data.token);
        localStorage.setItem('group', res.data.group);
        localStorage.setItem('role', res.data.role);
        setAuth(true); 
      setRole(res.data.role);
      navigate('/login');
      } catch (err) {
        setError('Registration failed');
      }
    };
  return (
    <div>
        <h2>Register</h2>
        <form onSubmit={handleSubmit}>
          <input type="text" placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} required />
          <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          <select value={group} onChange={(e) => setGroup(e.target.value)}>
             <option value="">-- Choose a group --</option>
            <option value="women">Women</option>
            <option value="men">Men</option>
          </select>
          <select value={role} onChange={(e) => setRoleLocal(e.target.value)}>
            <option value="user">User</option>
            <option value="admin">Admin</option>
          </select>
          <button type="submit">Register</button>
        </form>
        {error && <p>{error}</p>}
        <p>Already have an account? <Link to="/login">Login</Link></p>
    </div>
  )
}

export default Register



