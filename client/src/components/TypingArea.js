import React, { useState, useEffect, useRef } from 'react';
import './TypingArea.css';

function TypingArea({ quote, onProgressUpdate, myStats }) {
  const [input, setInput] = useState('');
  const [startTime, setStartTime] = useState(null);
  const inputRef = useRef(null);

  useEffect(() => {
    // Focus input when component mounts
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  useEffect(() => {
    // Reset when quote changes
    setInput('');
    setStartTime(null);
  }, [quote]);

  const handleInputChange = (e) => {
    const value = e.target.value;
    
    // Start timer on first character
    if (!startTime && value.length > 0) {
      setStartTime(Date.now());
    }

    // Don't allow input longer than the quote
    if (value.length > quote.text.length) {
      return;
    }

    setInput(value);

    // Calculate errors
    let currentErrors = 0;
    for (let i = 0; i < value.length; i++) {
      if (value[i] !== quote.text[i]) {
        currentErrors++;
      }
    }

    // Calculate stats
    const progress = (value.length / quote.text.length) * 100;
    const timeElapsed = startTime ? (Date.now() - startTime) / 1000 / 60 : 0; // in minutes
    const wordsTyped = value.trim().split(/\s+/).length;
    const wpm = timeElapsed > 0 ? Math.round(wordsTyped / timeElapsed) : 0;
    const accuracy = value.length > 0 ? Math.round(((value.length - currentErrors) / value.length) * 100) : 100;

    onProgressUpdate(Math.min(progress, 100), wpm, accuracy);
  };

  const renderText = () => {
    const chars = quote.text.split('');
    return chars.map((char, index) => {
      let className = 'char';
      
      if (index < input.length) {
        if (input[index] === char) {
          className += ' correct';
        } else {
          className += ' incorrect';
        }
      } else if (index === input.length) {
        className += ' current';
      }

      return (
        <span key={index} className={className}>
          {char}
        </span>
      );
    });
  };

  return (
    <div className="typing-area">
      <div className="quote-display">
        <div className="verse-reference">{quote.reference}</div>
        <div className="text-display">
          {renderText()}
        </div>
      </div>

      <div className="input-section">
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={handleInputChange}
          className="typing-input"
          placeholder="Start typing..."
          spellCheck={false}
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
        />
      </div>

      <div className="stats-display">
        <div className="stat-box">
          <div className="stat-label">WPM</div>
          <div className="stat-big">{Math.round(myStats.wpm)}</div>
        </div>
        <div className="stat-box">
          <div className="stat-label">Accuracy</div>
          <div className="stat-big">{Math.round(myStats.accuracy)}%</div>
        </div>
        <div className="stat-box">
          <div className="stat-label">Progress</div>
          <div className="stat-big">{Math.round(myStats.progress)}%</div>
        </div>
      </div>
    </div>
  );
}

export default TypingArea;
