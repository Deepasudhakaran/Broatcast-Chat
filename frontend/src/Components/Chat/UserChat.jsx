
import React, { useState, useEffect }from 'react'
import io from 'socket.io-client';
   import axios from 'axios';
import { useNavigate } from 'react-router-dom';
   const socket = io('http://localhost:5000');

const UserChat = ({ role, setRole }) => {

const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [username, setUsername] = useState('Anonymous');
  const group = localStorage.getItem('group') || 'women';  
  const token = localStorage.getItem('token');
  useEffect(() => {
    if (token) {
      socket.emit('joinGroup', group);
      axios.get('http://localhost:5000/api/chat/messages', { headers: { Authorization: `Bearer ${token}` } })
        .then(res => setMessages(res.data))
        .catch(err => console.log('Auth error'));
    }
    socket.on('receiveMessage', (data) => {
      if (data.group === group) setMessages(prev => [...prev, data]);  
    });
    return () => socket.off('receiveMessage');
  }, [group, token]);



const sendMessage = () => {
    if (input.trim() && token) {
      const message = { user: username, text: input, group };
      socket.emit('sendMessage', message);
      axios.post('http://localhost:5000/api/chat/messages', { text: input }, { headers: { Authorization: `Bearer ${token}` } });  // Send to user's group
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
      <h2>{group} Group Chat</h2>
      <input value={username} onChange={e => setUsername(e.target.value)} placeholder="Your display name" />
      <div className="messages">
        {messages.map((msg, idx) => (
          <p key={idx}><strong>{msg.user}:</strong> {msg.text}</p>
        ))}
      </div>
      <input value={input} onChange={e => setInput(e.target.value)} placeholder="Type a message" onKeyPress={e => e.key === 'Enter' && sendMessage()} />
      <button onClick={sendMessage}>Send</button>
      <button onClick={logout}>Logout</button>
    </div>
    </div>
  )
}

export default UserChat