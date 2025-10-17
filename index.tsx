import React from 'react';
import ReactDOM from 'react-dom/client';
// Fix: Corrected import path for App component.
import App from './App';
import { ThemeProvider } from './contexts/ThemeContext';
import { LanguageProvider } from './contexts/LanguageContext';
import { RideProvider } from './contexts/RideContext';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <ThemeProvider>
      <LanguageProvider>
        <RideProvider>
          <App />
        </RideProvider>
      </LanguageProvider>
    </ThemeProvider>
  </React.StrictMode>
);
