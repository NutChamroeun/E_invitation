import React from 'react';
import { createRoot } from 'react-dom/client';

// Self-hosted Khmer & Latin subset fonts (zero FOUT/CLS, zero unused Cyrillic/Vietnamese font bloat)
import '@fontsource/moul/khmer-400.css';
import '@fontsource/moul/latin-400.css';
import '@fontsource/battambang/khmer-400.css';
import '@fontsource/battambang/khmer-700.css';
import '@fontsource/battambang/latin-400.css';
import '@fontsource/battambang/latin-700.css';
import '@fontsource/cormorant-garamond/latin-400.css';
import '@fontsource/cormorant-garamond/latin-400-italic.css';
import '@fontsource/cormorant-garamond/latin-600.css';
import '@fontsource/cormorant-garamond/latin-600-italic.css';
import '@fontsource/cormorant-garamond/latin-700.css';

import './index.css';
import App from './App';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);