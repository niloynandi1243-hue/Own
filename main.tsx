import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { I18nProvider } from './i18n';
import { ThemeProvider } from './theme/ThemeContext';
import './styles/tokens.css';
import './styles/base.css';
import './styles/components.css';
import './styles/background.css';
import './styles/home.css';
import './styles/education.css';
import './styles/vet.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <I18nProvider>
        <ThemeProvider>
          <App />
        </ThemeProvider>
      </I18nProvider>
    </BrowserRouter>
  </StrictMode>,
);
