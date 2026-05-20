// const express = require('express');
// const app = express();
// const { Server } = require('socket.io');
// const http = require('http');
// const server = http.createServer(app);
// const io = new Server(server);
// const port = 5000;

// // Serve the HTML file
// app.get('/', (req, res) => {
//   res.sendFile(__dirname + '/index.html');
// });

// // Handle socket connections
// io.on('connection', (socket) => {
//   console.log('A user connected');

//   socket.on('send name', (username) => {
//     io.emit('send name', username);
//   });

//   socket.on('send message', (chat) => {
//     io.emit('send message', chat);
//   });

//   socket.on('disconnect', () => {
//     console.log('User disconnected');
//   });
// });

// // Start the server
// server.listen(port, () => {
//   console.log(`Server is listening at the port: ${port}`);
// });


const express = require('express');
const app = express();

const { Server } = require('socket.io');
const http = require('http');
const path = require('path');

app.use(express.static(__dirname));

const server = http.createServer(app);

const io = new Server(server);

const port = process.env.PORT || 5000;

// Serve HTML file
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// Socket connection
io.on('connection', (socket) => {
  console.log('A user connected');

  socket.on('send name', (username) => {
    io.emit('send name', username);
  });

  socket.on('send message', (chat) => {
    io.emit('send message', chat);
  });

  socket.on('disconnect', () => {
    console.log('User disconnected');
  });
});

// Start server
server.listen(port, () => {
  console.log(`Server is listening at port: ${port}`);
});