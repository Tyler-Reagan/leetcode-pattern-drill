import '@fontsource/barlow/400.css'
import '@fontsource/barlow/500.css'
import '@fontsource/barlow/600.css'
import '@fontsource/barlow-condensed/500.css'
import '@fontsource/barlow-condensed/600.css'
import '@fontsource/barlow-condensed/700.css'

import ReactDOM from 'react-dom/client'
import App from '@components/App/App'
import { templateCode } from '@/finder/templates'
import { highlighter } from '@components/Code/loadHighlighter'

ReactDOM.createRoot(document.getElementById('root')!).render(<App />)

// Lazy chunks, fetched while idle so a template opened at the end of a run is already there.
const preloadCode = () => {
    void templateCode.load()
    void highlighter.load()
}
if ('requestIdleCallback' in window) window.requestIdleCallback(preloadCode, { timeout: 3000 })
else setTimeout(preloadCode, 1500)
