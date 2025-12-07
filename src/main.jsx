import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// i18n konfiguratsiyasini App-dan oldin import qilamiz
import './i18n/I18nScleton.jsx'

import { ToastContainer } from 'react-toastify'

createRoot(document.getElementById('root')).render(
    <>
        <App />
        <ToastContainer />
    </>
)
