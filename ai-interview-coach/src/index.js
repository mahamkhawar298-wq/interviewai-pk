import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';  // ← Ye line add karein
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <BrowserRouter>  {/* ← App ko BrowserRouter se wrap karein */}
      <App />
    </BrowserRouter>
  </React.StrictMode>
);