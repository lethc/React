// Punto de entrada: monta el componente App dentro del <div id="root"> de index.html.
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './App.css'

createRoot(document.getElementById('root')).render(<App />)
