import React, { useState } from 'react';
import Game from './components/Game';
import './App.css';

function App() {
  const [roomId, setRoomId] = useState('');
  const [playerName, setPlayerName] = useState('');
  const [joined, setJoined] = useState(false);

  const handleJoin = (e) => {
    e.preventDefault();
    if (roomId.trim() && playerName.trim()) {
      setJoined(true);
    }
  };

  const handleLeave = () => {
    setJoined(false);
    setRoomId('');
  };

  if (joined) {
    return <Game roomId={roomId} playerName={playerName} onLeave={handleLeave} />;
  }

  return (
    <div className="app">
      <div className="landing-container">
        <div className="landing-card">
          <h1 className="title">
            <span className="cross-icon">✝</span>
            TypeRacer Bible
          </h1>
          <p className="subtitle">Test your typing speed with Scripture</p>
          
          <form onSubmit={handleJoin} className="join-form">
            <div className="input-group">
              <label htmlFor="playerName">Your Name</label>
              <input
                id="playerName"
                type="text"
                placeholder="Enter your name"
                value={playerName}
                onChange={(e) => setPlayerName(e.target.value)}
                maxLength={20}
                required
              />
            </div>
            
            <div className="input-group">
              <label htmlFor="roomId">Room Code</label>
              <input
                id="roomId"
                type="text"
                placeholder="Enter room code (e.g., 'room1')"
                value={roomId}
                onChange={(e) => setRoomId(e.target.value)}
                maxLength={20}
                required
              />
              <small>Share this code with friends to play together!</small>
            </div>
            
            <button type="submit" className="join-button">
              Join Game
            </button>
          </form>
          
          <div className="info-box">
            <h3>How to Play:</h3>
            <ul>
              <li>Enter your name and create/join a room</li>
              <li>Wait for other players to join</li>
              <li>Click "Start Game" when ready</li>
              <li>Type the Bible verse as fast and accurately as you can!</li>
              <li>Compete with friends to get the highest WPM</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
