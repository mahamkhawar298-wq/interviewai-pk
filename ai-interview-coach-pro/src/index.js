import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';  // Change this line to import from './App'

// App already contains HashRouter internally — do NOT wrap in Router here
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);