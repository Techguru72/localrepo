import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="app">
      <div className="background-gradient"></div>
      
      <header className="header fade-in">
        <div className="logo">
          <span className="gradient-text">Local Repo</span>
        </div>
        <nav className="nav">
          <a href="#home" className="nav-link">Home</a>
          <a href="#about" className="nav-link">About</a>
          <a href="#contact" className="nav-link">Contact</a>
        </nav>
      </header>

      <main className="main-content">
        <section className="hero fade-in">
          <h1 className="hero-title">
            Welcome to Your
            <br />
            <span className="gradient-text">React Foundation</span>
          </h1>
          <p className="hero-subtitle">
            A modern, beautiful starting point for your next amazing project
          </p>
          
          <div className="card glass-card fade-in">
            <h2 className="card-title">Interactive Counter</h2>
            <div className="counter-display">{count}</div>
            <div className="button-group">
              <button 
                className="btn btn-primary" 
                onClick={() => setCount(count + 1)}
              >
                Increment +
              </button>
              <button 
                className="btn btn-secondary" 
                onClick={() => setCount(0)}
              >
                Reset
              </button>
              <button 
                className="btn btn-secondary" 
                onClick={() => setCount(count - 1)}
              >
                Decrement -
              </button>
            </div>
          </div>

          <div className="features">
            <div className="feature-card glass-card">
              <div className="feature-icon">⚡</div>
              <h3>Lightning Fast</h3>
              <p>Built with Vite for instant HMR and optimized builds</p>
            </div>
            <div className="feature-card glass-card">
              <div className="feature-icon">🎨</div>
              <h3>Beautiful Design</h3>
              <p>Modern UI with gradients, glassmorphism, and smooth animations</p>
            </div>
            <div className="feature-card glass-card">
              <div className="feature-icon">📱</div>
              <h3>Responsive</h3>
              <p>Looks great on all devices, from mobile to desktop</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>Built with React + Vite | Your Local Repo Foundation</p>
      </footer>
    </div>
  )
}

export default App
