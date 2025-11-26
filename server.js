const express = require('express');
const app = express();
const http = require('http').createServer(app);
const io = require('socket.io')(http);

const PORT = process.env.PORT || 3000;

app.use(express.static('public'));

const rooms = {};

// Initialize 30 rooms
for (let i = 1; i <= 30; i++) {
  rooms[i] = {
    users: new Map()
  };
}

io.on('connection', (socket) => {
  console.log('A user connected');

  socket.on('join room', (data) => {
    const { username, roomNumber } = data;

    if (!rooms[roomNumber]) {
      return;
    }

    socket.username = username;
    socket.roomNumber = roomNumber;

    socket.join(`room-${roomNumber}`);
    rooms[roomNumber].users.set(socket.id, username);

    io.to(`room-${roomNumber}`).emit('user joined', {
      username: username,
      userCount: rooms[roomNumber].users.size
    });

    console.log(`${username} joined room ${roomNumber}`);
  });

  socket.on('chat message', (msg) => {
    const roomNumber = socket.roomNumber;
    const username = socket.username;

    if (username && roomNumber && rooms[roomNumber]) {
      io.to(`room-${roomNumber}`).emit('chat message', {
        username: username,
        message: msg,
        timestamp: new Date().toLocaleTimeString()
      });
    }
  });

  socket.on('typing', () => {
    const roomNumber = socket.roomNumber;
    const username = socket.username;

    if (username && roomNumber) {
      socket.to(`room-${roomNumber}`).emit('typing', username);
    }
  });

  socket.on('stop typing', () => {
    const roomNumber = socket.roomNumber;

    if (roomNumber) {
      socket.to(`room-${roomNumber}`).emit('stop typing');
    }
  });

  socket.on('disconnect', () => {
    const username = socket.username;
    const roomNumber = socket.roomNumber;

    if (username && roomNumber && rooms[roomNumber]) {
      rooms[roomNumber].users.delete(socket.id);
      io.to(`room-${roomNumber}`).emit('user left', {
        username: username,
        userCount: rooms[roomNumber].users.size
      });
      console.log(`${username} left room ${roomNumber}`);
    }
    console.log('User disconnected');
  });
});

http.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
