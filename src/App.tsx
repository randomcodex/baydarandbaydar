import { BrowserRouter } from 'react-router-dom'
import { Router } from './router'
import { Suspense, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { ErrorBoundary } from './components'

function AppContent() {
  console.log('🏠 AppContent rendering...')
  const location = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }, [location.pathname, location.key])

  return (
    <div className='app'>
      <Router />
    </div>
  )
}

function App() {
  console.log('🎯 App component rendering...')
  
  try {
    return (
      <ErrorBoundary>
        <BrowserRouter>
          <Suspense fallback={
            <div className="loading-spinner" style={{ 
              color: 'white', 
              padding: '20px', 
              textAlign: 'center' 
            }}>
              Loading...
            </div>
          }>
            <AppContent />
          </Suspense>
        </BrowserRouter>
      </ErrorBoundary>
    )
  } catch (error) {
    console.error('💥 Error in App component:', error)
    return (
      <div style={{ 
        color: 'white', 
        padding: '20px', 
        fontFamily: 'Arial, sans-serif' 
      }}>
        <h1>App Error</h1>
        <p>Error in App component: {String(error)}</p>
      </div>
    )
  }
}

export default App
