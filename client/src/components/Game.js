import React, { useState, useEffect, useRef } from 'react';
import io from 'socket.io-client';
import WaitingRoom from './WaitingRoom';
import TypingArea from './TypingArea';
import PlayerList from './PlayerList';
import Results from './Results';
import './Game.css';

function Game({ roomId, playerName, onLeave }) {
  const [players, setPlayers] = useState([]);
  const [quote, setQuote] = useState(null);
  const [gameStarted, setGameStarted] = useState(false);
  const [gameEnded, setGameEnded] = useState(false);
  const [countdown, setCountdown] = useState(null);
  const [error, setError] = useState(null);
  const [myStats, setMyStats] = useState({ progress: 0, wpm: 0, accuracy: 100 });
  const socketRef = useRef(null);

  useEffect(() => {
    // Create socket connection
    socketRef.current = io('http://localhost:3002', {
      reconnection: true,
      reconnectionDelay: 1000,
      reconnectionAttempts: 5
    });

    const socket = socketRef.current;

    // Join room
    socket.emit('join-room', { roomId, playerName });

    // Listen for room updates
    socket.on('room-update', (data) => {
      setPlayers(data.players);
      setQuote(data.quote);
      setGameStarted(data.gameStarted);
    });

    socket.on('room-error', (data) => {
      setError(data.message);
    });

    socket.on('countdown', (count) => {
      setCountdown(count);
    });

    socket.on('game-start', () => {
      setCountdown(null);
      setGameStarted(true);
    });

    socket.on('player-update', (data) => {
      setPlayers(prev => 
        prev.map(p => 
          p.id === data.playerId 
            ? { ...p, progress: data.progress, wpm: data.wpm, accuracy: data.accuracy }
            : p
        )
      );
    });

    socket.on('player-finished', (data) => {
      setPlayers(prev =>
        prev.map(p =>
          p.id === data.playerId
            ? { ...p, finished: true, finishTime: data.finishTime }
            : p
        )
      );
    });

    socket.on('game-end', (data) => {
      setPlayers(data.players);
      setGameEnded(true);
    });

    socket.on('game-reset', (data) => {
      setPlayers(data.players);
      setQuote(data.quote);
      setGameStarted(false);
      setGameEnded(false);
      setCountdown(null);
      setMyStats({ progress: 0, wpm: 0, accuracy: 100 });
    });

    return () => {
      socket.off('room-update');
      socket.off('room-error');
      socket.off('countdown');
      socket.off('game-start');
      socket.off('player-update');
      socket.off('player-finished');
      socket.off('game-end');
      socket.off('game-reset');
      socket.disconnect();
    };
  }, [roomId, playerName]);

  const handleStartGame = () => {
    if (socketRef.current) {
      socketRef.current.emit('start-game');
    }
  };

  const handleProgressUpdate = (progress, wpm, accuracy) => {
    setMyStats({ progress, wpm, accuracy });
    if (socketRef.current) {
      socketRef.current.emit('player-progress', { progress, wpm, accuracy });
    }
  };

  const handleRestart = () => {
    if (socketRef.current) {
      socketRef.current.emit('restart-game');
    }
  };

  const handleLeaveRoom = () => {
    if (socketRef.current) {
      socketRef.current.disconnect();
    }
    onLeave();
  };

  if (error) {
    return (
      <div className="game-container">
        <div className="error-message">
          <h2>Error</h2>
          <p>{error}</p>
          <button onClick={handleLeaveRoom} className="leave-button">
            Back to Lobby
          </button>
        </div>
      </div>
    );
  }

  if (!quote) {
    return (
      <div className="game-container">
        <div className="loading">Loading...</div>
      </div>
    );
  }

  return (
    <div className="game-container">
      <div className="game-header">
        <h1 className="game-title">
          <span className="cross-icon">✝</span>
          TypeRacer Bible
        </h1>
        <div className="room-info">
          <span className="room-code">Room: {roomId}</span>
          <button onClick={handleLeaveRoom} className="leave-button">
            Leave Room
          </button>
        </div>
      </div>

      {countdown !== null && (
        <div className="countdown-overlay">
          <div className="countdown-number">
            {countdown === 0 ? 'GO!' : countdown}
          </div>
        </div>
      )}

      {!gameStarted && !gameEnded && (
        <WaitingRoom
          players={players}
          onStartGame={handleStartGame}
          quote={quote}
        />
      )}

      {gameStarted && !gameEnded && (
        <>
          <PlayerList players={players} currentPlayerId={socketRef.current?.id} />
          <TypingArea
            quote={quote}
            onProgressUpdate={handleProgressUpdate}
            myStats={myStats}
          />
        </>
      )}

      {gameEnded && (
        <Results
          players={players}
          onRestart={handleRestart}
          currentPlayerId={socketRef.current?.id}
        />
      )}
    </div>
  );
}

export default Game;
