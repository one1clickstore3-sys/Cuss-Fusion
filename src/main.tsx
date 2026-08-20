import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import { CartProvider } from './context/CartContext.tsx';
import { AuthProvider } from './context/AuthContext.tsx';
import { MediaProvider } from './context/MediaContext.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AuthProvider>
      <CartProvider>
        <MediaProvider>
          <App />
        </MediaProvider>
      </CartProvider>
    </AuthProvider>
  </StrictMode>,
);

