import React, { useState } from 'react';
import './App.css';
// import AdminPanel from './Components/AdminPanel';
import UserChat from './Components/Chat/UserChat';
import { Navigate, Route, Routes } from 'react-router-dom';
import Login from './Components/Login/Login';
import Register from './Components/Register/Register';
import { useEffect } from 'react';
import AdminChat from './Components/AdminChat/AdminChat';

function App() {
// const [isAuthenticated, setIsAuthenticated] = useState(false);
//   const [role, setRole] = useState("user");
//   useEffect(() => {
//     const token = localStorage.getItem('token');
//     if (token) setIsAuthenticated(true);
//   }, []);


const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [role, setRole] = useState("user");

  useEffect(() => {
    const token = localStorage.getItem('token');
    const storedRole = localStorage.getItem('role');
    if (token) {
      setIsAuthenticated(true);
      if (storedRole) setRole(storedRole);
    }
  }, []);
  return (
    <div className="App">
      <Routes>
    
        <Route path="/login" element={<Login setAuth={setIsAuthenticated} setRole={setRole} />} />
        <Route path="/register" element={<Register setAuth={setIsAuthenticated} setRole={setRole} />} />
        <Route path="/admin" element={isAuthenticated && role === 'admin' ? <AdminChat role={role} setRole={setRole} /> : <Navigate to="/login" />} />
        <Route path="/user" element={isAuthenticated && role === 'user' ? <UserChat role={role} setRole={setRole} /> : <Navigate to="/login" />} />
        <Route path="/" element={<Navigate to="/login" />} />
    
      </Routes>
    </div>
  );
}

export default App;
