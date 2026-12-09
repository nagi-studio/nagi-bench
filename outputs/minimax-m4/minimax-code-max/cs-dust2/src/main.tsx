import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { installUiScale } from './ui/scale';
import './styles.css';

installUiScale();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
