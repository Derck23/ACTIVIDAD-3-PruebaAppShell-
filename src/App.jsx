import { useState } from 'react'
import Header from './components/Header'
import Navigation from './components/Navigation'
import Footer from './components/Footer'
import HomeView from './components/views/HomeView'
import ProductsView from './components/views/ProductsView'
import NewsView from './components/views/NewsView'
import TasksView from './components/views/TasksView'
import './index.css'
import './App.css'

function App() {
  const [currentView, setCurrentView ] = useState('home')
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const renderView = () => {
    switch (currentView) {
      case 'home':
        return <HomeView />
      case 'products':
        return <ProductsView />
      case 'news':
        return <NewsView />
      case 'tasks':
        return <TasksView />
      default:
        return <HomeView />
    }
  }

  const handleNavigation = (view) => {
    setCurrentView(view)
    setIsMenuOpen(false)
  }

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  return (
     <div className="app-shell">
      <Header onMenuToggle={toggleMenu} />
      <Navigation 
        currentView={currentView} 
        onNavigate={handleNavigation}
        isOpen={isMenuOpen}
      />
      <main className="main-content">
        {renderView()}
      </main>
      <Footer />
    </div>
  )
}

export default App
