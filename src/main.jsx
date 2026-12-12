// start appky - pismo, styly a App
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/inter/400.css' // шрифт inter звичайний
import '@fontsource/inter/600.css' // жирніший для заголовків
import './index.css'
import App from './App.jsx'

// беремо div root з index.html і туди малюємо App
createRoot(document.getElementById('root')).render(
    // StrictMode ловить помилки поки розробляю
    <StrictMode>
        <App />
    </StrictMode>,
)
