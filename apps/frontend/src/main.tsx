import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
<<<<<<< HEAD:frontend/src/main.tsx
=======
import './index.css';
>>>>>>> origin/develop:apps/frontend/src/main.tsx
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    
    </BrowserRouter>
  </StrictMode>,
)
