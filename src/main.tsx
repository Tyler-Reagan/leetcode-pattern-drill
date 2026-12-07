import '@fontsource/barlow/400.css'
import '@fontsource/barlow/500.css'
import '@fontsource/barlow/600.css'
import '@fontsource/barlow-condensed/500.css'
import '@fontsource/barlow-condensed/600.css'
import '@fontsource/barlow-condensed/700.css'

import ReactDOM from 'react-dom/client'
import App from '@components/App/App'
import { loadTemplateCode } from '@/finder/templates'
import { loadHighlighter } from '@components/Code/loadHighlighter'

ReactDOM.createRoot(document.getElementById('root')!).render(<App />)

// Template sources and highlight.js are split out of the entry chunk. Fetch them once the page is
// idle, so a template opened at the end of a drill run is already there.
const preloadCode = () => {
    void loadTemplateCode()
    void loadHighlighter()
}
if ('requestIdleCallback' in window) window.requestIdleCallback(preloadCode, { timeout: 3000 })
else setTimeout(preloadCode, 1500)
