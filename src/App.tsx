import { useEffect } from 'react'
import { Link, Route, Routes, useLocation } from 'react-router'
import Header from './components/Header'
import Footer from './components/Footer'
import PageMetadata from './components/PageMetadata'
import { siteRoutes } from './routes'

function ScrollToLocation() {
  const { pathname, hash, key } = useLocation()

  useEffect(() => {
    if (hash) {
      let id = hash.slice(1)
      try {
        id = decodeURIComponent(id)
      } catch {
        // Malformed URL fragments should not break navigation.
      }
      const target = document.getElementById(id)
      target?.scrollIntoView({ behavior: 'instant' })
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
  }, [pathname, hash, key])

  return null
}

function NotFoundPage() {
  return (
    <>
      <PageMetadata title="Page Not Found | ClickPrint" description="This page could not be found. Visit ClickPrint to print online or contact our support team." noIndex />
      <main className="cp-in py-20 text-center">
        <p className="font-sora font-bold text-blue mb-3">404</p>
        <h1 className="font-sora font-extrabold text-3xl text-ink mb-4">Page not found</h1>
        <p className="text-body mb-8">The page you’re looking for doesn’t exist or has moved.</p>
        <Link to="/" className="cp-btn-primary inline-flex bg-coral text-white font-bold px-6 py-3 rounded-xl">Back to ClickPrint</Link>
      </main>
    </>
  )
}

export default function App() {
  return (
    <>
      <ScrollToLocation />
      <Header />
      <Routes>
        {siteRoutes.map(({ path, title, description, Component }) => (
          <Route key={path} path={path} caseSensitive element={
            <>
              <PageMetadata path={path} title={title} description={description} />
              <Component />
            </>
          } />
        ))}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      <Footer />
    </>
  )
}
