
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const http = require('http');
const socketIo = require('socket.io');
require('dotenv').config();

const app = express();
const server = http.createServer(app);
const io = socketIo(server, { cors: { origin: '*' } });

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGODB_URL, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.log(err));

// Routes
app.use('/api/auth', require('./Routes/Auth'));
app.use('/api/chat', require('./Routes/Chat'));

// Socket.io for broadcasting
io.on('connection', (socket) => {
    console.log('User connected');
    socket.on('joinGroup', (group) => {
      socket.join(group);
      console.log(`User joined ${group}`);
    });
    socket.on('sendMessage', (data) => {
      io.to(data.group).emit('receiveMessage', data);
    });
    socket.on('disconnect', () => console.log('User disconnected'));
  });

server.listen(5000, () => console.log('Server running on port 5000'));
