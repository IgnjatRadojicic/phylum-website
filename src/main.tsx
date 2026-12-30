import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App';
import './index.css';

const root = document.getElementById('root');
if (!root) throw new Error('index.html has no place for the page');
const app = <StrictMode><App /></StrictMode>;

// The finished page has its words already. With "npm run dev" it is still empty
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
