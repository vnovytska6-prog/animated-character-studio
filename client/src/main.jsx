import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter } from 'react-router';
import { AuthProvider } from './contexts/AuthContext';
import { StudioThemeProvider } from './contexts/ThemeContext';
import { FavouritesProvider } from './contexts/FavouritesContext';

const queryClient = new QueryClient();

createRoot(document.getElementById('root')).render(
  <StrictMode>
  <QueryClientProvider client={queryClient}>
  <BrowserRouter>
  <StudioThemeProvider>
  <AuthProvider>
  <FavouritesProvider>
  <App />
  </FavouritesProvider>
  </AuthProvider>
  </StudioThemeProvider>
  </BrowserRouter>
  </QueryClientProvider>
  </StrictMode>,
)
