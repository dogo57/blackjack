// src/index.js

import React from 'react';
import ReactDOM from 'react-dom/client';

// Importe os dois arquivos CSS globais. A ordem importa.
import './index.css';     // 1. Carrega as fontes primeiro.
import './global.css';  // 2. Aplica os estilos globais (cores, variáveis, etc).

import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);