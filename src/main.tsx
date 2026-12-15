import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { App } from './pages/App.tsx';
import { BrowserRouter } from 'react-router-dom';
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from './pages/Tanstack/Query/index.ts';

// registers <img-auto-parallax>
import 'img-auto-parallax/define';

// or configure first, under any tag name
import { configure, defineImgAutoParallax } from 'img-auto-parallax';

configure({ model: 'fastdepth' });
defineImgAutoParallax('depth-img');

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <QueryClientProvider client={queryClient}>
        <App />
      </QueryClientProvider>
    </BrowserRouter>
  </StrictMode>,
);
