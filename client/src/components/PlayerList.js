import React from 'react';
import './PlayerList.css';

function PlayerList({ players, currentPlayerId }) {
  return (
    <div className="player-list">
      <h3 className="player-list-title">Players</h3>
      <div className="player-cards">
        {players
          .sort((a, b) => b.progress - a.progress)
          .map((player, index) => (
            <div 
              key={player.id} 
              className={`player-card ${player.id === currentPlayerId ? 'current-player' : ''} ${player.finished ? 'finished' : ''}`}
            >
              <div className="player-card-header">
                <div className="player-info">
                  {index === 0 && player.progress > 0 && (
                    <span className="leader-badge">👑</span>
                  )}
                  <span className="player-name">
                    {player.name}
                    {player.id === currentPlayerId && ' (You)'}
                  </span>
                </div>
                {player.finished && (
                  <span className="finished-badge">✓ Finished</span>
                )}
              </div>
              
              <div className="player-stats">
                <div className="stat">
                  <span className="stat-label">WPM</span>
                  <span className="stat-value">{Math.round(player.wpm)}</span>
                </div>
                <div className="stat">
                  <span className="stat-label">Accuracy</span>
                  <span className="stat-value">{Math.round(player.accuracy)}%</span>
                </div>
              </div>

              <div className="progress-bar-container">
                <div 
                  className="progress-bar"
                  style={{ width: `${player.progress}%` }}
                >
                  {player.progress > 5 && (
                    <span className="progress-text">{Math.round(player.progress)}%</span>
                  )}
                </div>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
}

export default PlayerList;
