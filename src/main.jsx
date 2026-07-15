import React from 'react';
import ReactDOM from 'react-dom/client';
import App from '../brigadas_pc_veracruz.jsx';

const storage = {
  async get(key) {
    const raw = localStorage.getItem(key);
    return raw === null ? null : { value: raw };
  },
  async set(key, value) {
    localStorage.setItem(key, value);
    return true;
  },
};

window.storage = storage;

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
