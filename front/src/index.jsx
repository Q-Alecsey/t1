
import { createRoot } from 'react-dom/client'
import App from './App.jsx'

import '/src/utils/scss/base.scss'
import '/src/utils/tailwind.css'


createRoot(document.getElementById('root')).render(
    <App />
)
