import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import App from './App'
import { siteRoutes } from './routes'

export const paths = siteRoutes.map(({ path }) => path)

export function render(path: string, templateHead: string) {
  // Render the complete document so React 19 places page metadata in <head>.
  // The Vite-built head contains the hashed client scripts and stylesheets.
  return '<!doctype html>\n' + renderToString(
    <html lang="en">
      <head dangerouslySetInnerHTML={{ __html: templateHead }} />
      <body>
        <div id="root">
          <StrictMode>
            <StaticRouter location={path}>
              <App />
            </StaticRouter>
          </StrictMode>
        </div>
      </body>
    </html>,
  )
}
