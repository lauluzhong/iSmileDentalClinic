import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { BrowserRouter } from 'react-router-dom'
import { BookingProvider } from './context/BookingContext'
import { HelmetProvider } from 'react-helmet-async'
import { preloadRoute } from './lib/routeChunks'

const container = document.getElementById('root')

const tree = (
    <React.StrictMode>
        <HelmetProvider>
            <BrowserRouter>
                <BookingProvider>
                    <App />
                </BookingProvider>
            </BrowserRouter>
        </HelmetProvider>
    </React.StrictMode>
)

// Pre-rendered pages ship real markup inside #root (see
// scripts/prerender-home.js), so they hydrate: React adopts the DOM that is
// already painted instead of rebuilding it, and nothing on screen changes.
// Every other route is served the empty shell and mounts the normal way.
if (container.firstChild) {
    // A pre-rendered /services page needs its lazy page chunks in memory
    // first, so the whole page hydrates in one pass (see lazyPage). The
    // markup is already on screen, so waiting costs the visitor nothing. If a
    // chunk fails to load, hydrate anyway: React.lazy retries it.
    const hydrate = () => ReactDOM.hydrateRoot(container, tree)
    preloadRoute(window.location.pathname).then(hydrate, hydrate)
} else {
    ReactDOM.createRoot(container).render(tree)
}
