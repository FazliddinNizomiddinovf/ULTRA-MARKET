import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import './i18n/I18nScleton.jsx';
import { ToastContainer } from 'react-toastify';

const root = createRoot(document.getElementById('root'));
root.render(
  <>
    <App />
    <ToastContainer />
  </>
);
