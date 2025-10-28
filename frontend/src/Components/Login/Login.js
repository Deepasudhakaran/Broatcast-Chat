import React from 'react'
import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import './Login.css'

const Login = ({ setAuth, setRole }) => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post('http://localhost:5000/api/auth/login', { username, password });
            localStorage.setItem('token', res.data.token);
            localStorage.setItem('group', res.data.group);
            localStorage.setItem('role', res.data.role);
            setAuth(true); 
         const redirectPath = res.data.role === 'admin' ? '/admin' : '/user';
navigate(redirectPath);
        } catch (err) {
            setError('Invalid credentials');
        }
    };
    return (
        <div className="login-container">
            <div className="login-form">
            <h2 className="login-title">Login</h2>
            <form onSubmit={handleSubmit}>
                <input type="text"
                    placeholder="Username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                    className="login-input" />

                <input type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required 
                    className="login-input" />

                <button type="submit" className="login-button">Login</button>
            </form>
            {error && <p className="error-message">{error}</p>}
            <p className="register-link">Don't have an account? <Link to="/register">Register</Link></p>
        </div>
        </div>
    )
}

export default Login