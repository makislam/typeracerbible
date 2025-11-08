import React from 'react';
import './WaitingRoom.css';

function WaitingRoom({ players, onStartGame, quote }) {
  return (
    <div className="waiting-room">
      <div className="waiting-card">
        <h2 className="waiting-title">Waiting Room</h2>
        
        <div className="players-waiting">
          <h3>Players ({players.length})</h3>
          <div className="player-badges">
            {players.map(player => (
              <div key={player.id} className="player-badge">
                <span className="player-icon">👤</span>
                {player.name}
              </div>
            ))}
          </div>
        </div>

        <div className="quote-preview">
          <h3>Today's Verse:</h3>
          <p className="verse-text">"{quote.text}"</p>
          <p className="verse-reference">— {quote.reference}</p>
        </div>

        <button 
          onClick={onStartGame} 
          className="start-button"
          disabled={players.length < 1}
        >
          Start Game
        </button>

        <p className="waiting-hint">
          Invite friends using the room code above!
        </p>
      </div>
    </div>
  );
}

export default WaitingRoom;
