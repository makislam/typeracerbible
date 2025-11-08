const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST"]
  }
});

// Load Bible quotes
const bibleQuotes = JSON.parse(
  fs.readFileSync(path.join(__dirname, 'bible-quotes.json'), 'utf8')
);

// Game state management
const rooms = new Map();

function getRandomQuote() {
  return bibleQuotes[Math.floor(Math.random() * bibleQuotes.length)];
}

function createRoom(roomId) {
  const quote = getRandomQuote();
  return {
    id: roomId,
    players: new Map(),
    quote: quote,
    gameStarted: false,
    gameEnded: false,
    startTime: null
  };
}

io.on('connection', (socket) => {
  console.log('New client connected:', socket.id);

  socket.on('join-room', ({ roomId, playerName }) => {
    // Create room if it doesn't exist
    if (!rooms.has(roomId)) {
      rooms.set(roomId, createRoom(roomId));
    }

    const room = rooms.get(roomId);

    // Don't allow joining if game already started
    if (room.gameStarted) {
      socket.emit('room-error', { message: 'Game already in progress' });
      return;
    }

    // Add player to room
    room.players.set(socket.id, {
      id: socket.id,
      name: playerName,
      progress: 0,
      wpm: 0,
      accuracy: 100,
      finished: false,
      finishTime: null
    });

    socket.join(roomId);
    socket.roomId = roomId;

    // Send room data to all players
    io.to(roomId).emit('room-update', {
      players: Array.from(room.players.values()),
      quote: room.quote,
      gameStarted: room.gameStarted
    });

    console.log(`${playerName} joined room ${roomId}`);
  });

  socket.on('start-game', () => {
    const roomId = socket.roomId;
    if (!roomId || !rooms.has(roomId)) return;

    const room = rooms.get(roomId);
    if (room.gameStarted) return;

    room.gameStarted = true;
    room.startTime = Date.now();

    // Countdown before starting
    let countdown = 3;
    const countdownInterval = setInterval(() => {
      io.to(roomId).emit('countdown', countdown);
      countdown--;

      if (countdown < 0) {
        clearInterval(countdownInterval);
        io.to(roomId).emit('game-start', {
          startTime: room.startTime
        });
      }
    }, 1000);
  });

  socket.on('player-progress', ({ progress, wpm, accuracy }) => {
    const roomId = socket.roomId;
    if (!roomId || !rooms.has(roomId)) return;

    const room = rooms.get(roomId);
    const player = room.players.get(socket.id);

    if (player) {
      player.progress = progress;
      player.wpm = wpm;
      player.accuracy = accuracy;

      // Check if player finished
      if (progress >= 100 && !player.finished) {
        player.finished = true;
        player.finishTime = Date.now() - room.startTime;

        io.to(roomId).emit('player-finished', {
          playerId: socket.id,
          playerName: player.name,
          finishTime: player.finishTime,
          wpm: wpm,
          accuracy: accuracy
        });

        // Check if all players finished
        const allFinished = Array.from(room.players.values()).every(p => p.finished);
        if (allFinished) {
          room.gameEnded = true;
          io.to(roomId).emit('game-end', {
            players: Array.from(room.players.values())
          });
        }
      }

      // Broadcast updated player stats
      io.to(roomId).emit('player-update', {
        playerId: socket.id,
        progress: player.progress,
        wpm: player.wpm,
        accuracy: player.accuracy
      });
    }
  });

  socket.on('restart-game', () => {
    const roomId = socket.roomId;
    if (!roomId || !rooms.has(roomId)) return;

    const room = rooms.get(roomId);
    
    // Reset game state
    const newQuote = getRandomQuote();
    room.quote = newQuote;
    room.gameStarted = false;
    room.gameEnded = false;
    room.startTime = null;

    // Reset all players
    room.players.forEach(player => {
      player.progress = 0;
      player.wpm = 0;
      player.accuracy = 100;
      player.finished = false;
      player.finishTime = null;
    });

    io.to(roomId).emit('game-reset', {
      players: Array.from(room.players.values()),
      quote: newQuote
    });
  });

  socket.on('disconnect', () => {
    const roomId = socket.roomId;
    if (roomId && rooms.has(roomId)) {
      const room = rooms.get(roomId);
      const player = room.players.get(socket.id);
      
      if (player) {
        console.log(`${player.name} left room ${roomId}`);
        room.players.delete(socket.id);

        // Delete room if empty
        if (room.players.size === 0) {
          rooms.delete(roomId);
          console.log(`Room ${roomId} deleted`);
        } else {
          io.to(roomId).emit('room-update', {
            players: Array.from(room.players.values()),
            quote: room.quote,
            gameStarted: room.gameStarted
          });
        }
      }
    }
    console.log('Client disconnected:', socket.id);
  });
});

const PORT = process.env.PORT || 3002;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
