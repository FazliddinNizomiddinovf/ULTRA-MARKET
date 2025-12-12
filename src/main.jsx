import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import './i18n/I18nScleton.jsx'
import { ToastContainer } from 'react-toastify'

createRoot(document.getElementById('root')).render(
    <>
        <App />
        <ToastContainer />
    </>
)
