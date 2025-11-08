import React from 'react';
import './Results.css';

function Results({ players, onRestart, currentPlayerId }) {
  const sortedPlayers = [...players].sort((a, b) => {
    if (a.finished && !b.finished) return -1;
    if (!a.finished && b.finished) return 1;
    if (a.finished && b.finished) return a.finishTime - b.finishTime;
    return b.progress - a.progress;
  });

  const getMedal = (index) => {
    const medals = ['🥇', '🥈', '🥉'];
    return medals[index] || '🏅';
  };

  return (
    <div className="results-container">
      <div className="results-card">
        <h2 className="results-title">Race Complete!</h2>
        
        <div className="podium">
          {sortedPlayers.map((player, index) => (
            <div 
              key={player.id} 
              className={`podium-position ${player.id === currentPlayerId ? 'current-player' : ''} ${index === 0 ? 'winner' : ''}`}
            >
              <div className="position-header">
                <span className="medal">{getMedal(index)}</span>
                <span className="position-number">#{index + 1}</span>
              </div>
              
              <div className="player-name-result">
                {player.name}
                {player.id === currentPlayerId && ' (You)'}
              </div>

              {player.finished ? (
                <div className="player-results">
                  <div className="result-stat">
                    <span className="result-label">WPM</span>
                    <span className="result-value">{Math.round(player.wpm)}</span>
                  </div>
                  <div className="result-stat">
                    <span className="result-label">Accuracy</span>
                    <span className="result-value">{Math.round(player.accuracy)}%</span>
                  </div>
                  <div className="result-stat">
                    <span className="result-label">Time</span>
                    <span className="result-value">{(player.finishTime / 1000).toFixed(2)}s</span>
                  </div>
                </div>
              ) : (
                <div className="dnf">Did not finish</div>
              )}
            </div>
          ))}
        </div>

        <div className="results-actions">
          <button onClick={onRestart} className="restart-button">
            Race Again
          </button>
        </div>

        <div className="encouragement">
          <p>"I can do all things through Christ who strengthens me."</p>
          <p className="verse-ref">— Philippians 4:13</p>
        </div>
      </div>
    </div>
  );
}

export default Results;
