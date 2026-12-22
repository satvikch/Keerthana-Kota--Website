import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import '@fontsource/gloock';
import '@fontsource-variable/hanken-grotesk';
import App from './App.tsx';
import './index.css';

const root = document.getElementById('root')!;
const basename = import.meta.env.BASE_URL.replace(/\/$/, '');
const app = <StrictMode><BrowserRouter basename={basename}><App /></BrowserRouter></StrictMode>;
if (root.firstElementChild) hydrateRoot(root, app); else createRoot(root).render(app);
