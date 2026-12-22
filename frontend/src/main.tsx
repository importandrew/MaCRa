import React from 'react';
import ReactDOM, { Container } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.tsx';
import './index.css';
import './i18n';
import './monitoring';
import { AuthProvider } from './providers/auth/AuthContext.tsx';
import { EventProvider } from './providers/event/EventContext.tsx';
import { TableFontSizeProvider } from './providers/settings/TableFontSizeContext.tsx';

const basename = import.meta.env.BASE_URL.replace(/\/$/, '') || '/';

ReactDOM.createRoot(document.getElementById('root') as Container).render(
  <React.StrictMode>
    <AuthProvider>
      <EventProvider>
        <TableFontSizeProvider>
          <BrowserRouter basename={basename}>
            <App />
          </BrowserRouter>
        </TableFontSizeProvider>
      </EventProvider>
    </AuthProvider>
  </React.StrictMode>
);
