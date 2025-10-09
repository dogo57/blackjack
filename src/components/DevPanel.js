// src/components/DevPanel.js

import React from 'react';
import './DevPanel.css';

const DevPanel = ({ dispatch }) => {
  return (
    <div className="dev-panel">
      <h4>Dev Mode</h4>
      <div className="dev-buttons-grid">
        <button onClick={() => dispatch({ type: 'DEV_WIN_BLIND' })}>
          Vencer Blind
        </button>
        <button onClick={() => dispatch({ type: 'DEV_ADD_MONEY' })}>
          + $100
        </button>
        <button onClick={() => dispatch({ type: 'DEV_ADD_JOKER', payload: 'blackjack_joker' })}>
          Add Blackjack Joker
        </button>
        <button onClick={() => dispatch({ type: 'DEV_RESET_RUN' })}>
          Resetar Jogo
        </button>
      </div>
    </div>
  );
};

export default DevPanel;