import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, HashRouter, MemoryRouter } from 'react-router-dom';

// Fonts are bundled, so the site also works on slow or offline lab computers.
import '@fontsource-variable/kantumruy-pro'; // paragraphs and Khmer
import './styles/fonts.css'; // Tektur (titles) and Roboto Mono (labels)

import './styles/tokens.css';
import './styles/base.css';
import './styles/layout.css';
import './styles/editorial.css';

import App from './App.jsx';
import { LangProvider } from './i18n/LangContext.jsx';
import { ThemeProvider } from './theme/ThemeContext.jsx';

// Clean URLs (/courses/ict) by default.
// VITE_ROUTER=hash   for hosts that cannot send every path to index.html (GitHub Pages).
// VITE_ROUTER=memory when the site is shown inside another page and must not touch the URL.
const ROUTERS = { hash: HashRouter, memory: MemoryRouter };
const Router = ROUTERS[import.meta.env.VITE_ROUTER] ?? BrowserRouter;

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ThemeProvider>
      <LangProvider>
        <Router>
          <App />
        </Router>
      </LangProvider>
    </ThemeProvider>
  </React.StrictMode>,
);
