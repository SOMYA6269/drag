import { useEffect, useState } from 'react'
import logoImg from '../assets/images/ddfinal.png'
import './SplashScreen.css'

export default function SplashScreen() {
  const [isVisible, setIsVisible] = useState(true)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    // Progress animation
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval)
          return 100
        }
        return prev + 2
      })
    }, 50)

    // Minimum display time of 2.5 seconds
    const minDisplayTime = setTimeout(() => {
      setIsVisible(false)
    }, 2500)

    // Check if page is fully loaded
    const checkPageLoaded = () => {
      if (document.readyState === 'complete') {
        clearTimeout(minDisplayTime)
        setTimeout(() => {
          setIsVisible(false)
        }, 2000)
      }
    }

    window.addEventListener('load', checkPageLoaded)
    
    if (document.readyState === 'complete') {
      checkPageLoaded()
    }

    return () => {
      clearInterval(progressInterval)
      clearTimeout(minDisplayTime)
      window.removeEventListener('load', checkPageLoaded)
    }
  }, [])

  return (
    <div className={`splash-screen ${isVisible ? 'visible' : 'hidden'}`}>
      <div className="splash-background">
        <div className="splash-gradient-orb splash-gradient-orb--1"></div>
        <div className="splash-gradient-orb splash-gradient-orb--2"></div>
        <div className="splash-gradient-orb splash-gradient-orb--3"></div>
      </div>
      <div className="splash-content">
        <div className="splash-logo-container">
          <div className="splash-logo-glow"></div>
          <img src={logoImg} alt="Drag & Drop Logo" className="splash-logo-img" />
        </div>
        <div className="splash-brand-text">
          <h1>
            <span className="brand-name">Drag</span>
            <span className="brand-separator">&</span>
            <span className="brand-name">Drop</span>
          </h1>
          <p className="brand-subtitle">Retail software tools</p>
        </div>
        <div className="splash-tagline">
          <p>Design, launch, and scale retail flows with one modular software stack.</p>
        </div>
        <div className="splash-loader">
          <div className="loader-track">
            <div className="loader-bar" style={{ width: `${progress}%` }}></div>
          </div>
          <div className="loader-text">{progress}%</div>
        </div>
      </div>
    </div>
  )
}
