import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { Provider } from 'react-redux';
import { store } from '../src/redux/Store.tsx';
import ThemeProvider from './ThemeProvider.tsx';
import { BrowserRouter } from "react-router-dom";
import App from './App.tsx'
import { Toaster } from 'react-hot-toast';



createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
      <ThemeProvider>
        <BrowserRouter>
          <Toaster />
          <App />
        </BrowserRouter>
      </ThemeProvider>
    </Provider>
  </StrictMode>,
)
