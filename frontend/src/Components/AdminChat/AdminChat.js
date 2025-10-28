import axios from 'axios';
import React from 'react'
import { useState } from 'react';
import { useEffect } from 'react';

import io from 'socket.io-client';

const socket = io('http://localhost:5000');

const AdminChat = ({ role, setRole }) => {
    const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [targetGroup, setTargetGroup] = useState('women');
  const [username, setUsername] = useState('Admin');
  const group = localStorage.getItem('group') || 'women';  // Admin's own group for viewing
  const token = localStorage.getItem('token');
  useEffect(() => {
    if (token) {
      socket.emit('joinGroup', group);  // Join admin's group for viewing
      axios.get('http://localhost:5000/api/chat/messages', { headers: { Authorization: `Bearer ${token}` } })
        .then(res => setMessages(res.data))
        .catch(err => console.log('Auth error'));
    }
    socket.on('receiveMessage', (data) => {
      if (data.group === group) setMessages(prev => [...prev, data]);  // Show admin's group messages
    });
    return () => socket.off('receiveMessage');
  }, [group, token]);
  const sendMessage = () => {
    if (input.trim() && token) {
      const message = { user: username, text: input, group: targetGroup };  // Send to selected group
      socket.emit('sendMessage', message);
      axios.post('http://localhost:5000/api/chat/messages', { text: input, targetGroup }, { headers: { Authorization: `Bearer ${token}` } });
      setInput('');
    }
  };
  const logout = () => {
    localStorage.clear();
    setRole('user');
  };
  return (
    <div>
        <div className="chat-container">
      <h2>Admin Panel - {group} Group</h2>
      <input value={username} onChange={e => setUsername(e.target.value)} placeholder="Your display name" />
      <select value={targetGroup} onChange={(e) => setTargetGroup(e.target.value)}>
        <option value="women">Women</option>
        <option value="men">Men</option>
      </select>
      <div className="messages">
        {messages.map((msg, idx) => (
          <p key={idx}><strong>{msg.user}:</strong> {msg.text}</p>
        ))}
      </div>
      <input value={input} onChange={e => setInput(e.target.value)} placeholder="Type a message" onKeyPress={e => e.key === 'Enter' && sendMessage()} />
      <button onClick={sendMessage}>Send to {targetGroup}</button>
      <button onClick={logout}>Logout</button>
    </div>
    </div>
  )
}

export default AdminChat