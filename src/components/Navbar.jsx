import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import logoImg from '../assets/images/ddfinal.png'
import './Navbar.css'
import { 
  FaHome, 
  FaRocket, 
  FaTools, 
  FaEnvelope, 
  FaPlayCircle,
  FaBars,
  FaTimes
} from 'react-icons/fa'

export default function Navbar() {
  const location = useLocation()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [lastScrollY, setLastScrollY] = useState(0)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      const currentY = window.scrollY
      setScrolled(currentY > 20)
      if (currentY > lastScrollY && currentY > 80) {
        setHidden(true)
      } else {
        setHidden(false)
      }
      setLastScrollY(currentY)
    }
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [lastScrollY])

  useEffect(() => {
    if (mobileMenuOpen) document.body.classList.add('no-scroll')
    else document.body.classList.remove('no-scroll')
    return () => document.body.classList.remove('no-scroll')
  }, [mobileMenuOpen])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setMobileMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    setMobileMenuOpen(false)
  }, [location.pathname])

  const navItems = [
    { path: '/', label: 'Home', icon: FaHome },
    { path: '/features', label: 'Features', icon: FaRocket },
    { path: '/upcoming-tools', label: 'Upcoming Tools', icon: FaTools },
    { path: '/support/contact', label: 'Contact', icon: FaEnvelope },
  ]

  const isActive = (path) => {
    if (path === '/') {
      return location.pathname === '/'
    }
    return location.pathname.startsWith(path)
  }

  return (
    <nav className={`navbar ${hidden ? 'navbar-hidden' : ''} ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-container">
        <Link to="/" className="nav-brand" onClick={() => setMobileMenuOpen(false)}>
          <div className="logo-container">
            <img src={logoImg} alt="Drag & Drop Logo" className="navbar-logo-img" />
            <div className="brand-text">
              <span className="brand-name">Drag & Drop</span>
              <span className="brand-tagline">Software Tools</span>
            </div>
          </div>
        </Link>

        <button
          className={`mobile-menu-toggle ${mobileMenuOpen ? 'active' : ''}`}
          aria-label="Toggle menu"
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <FaTimes className="menu-icon" /> : <FaBars className="menu-icon" />}
        </button>

        {/* Mobile Overlay */}
        {mobileMenuOpen && (
          <div
            className="nav-overlay active"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="false"
          >
            <div
              id="mobile-menu"
              className="nav-links active"
              role="menu"
              aria-labelledby="mobile-menu"
              aria-hidden="false"
              onClick={(e) => e.stopPropagation()}
            >
            <div className="mobile-menu-header">
              <div className="mobile-brand">
                <img src={logoImg} alt="Drag & Drop Logo" className="mobile-logo-img" />
                <span className="mobile-brand-name">Drag & Drop</span>
              </div>
              <button
                className="mobile-menu-close"
                aria-label="Close menu"
                onClick={() => setMobileMenuOpen(false)}
              >
                <FaTimes className="close-icon" />
              </button>
            </div>

            <div className="nav-links-content">
              {navItems.map((item, index) => {
                const IconComponent = item.icon
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    role="menuitem"
                    className={`nav-link ${isActive(item.path) ? 'active' : ''}`}
                    onClick={() => setMobileMenuOpen(false)}
                    style={{ '--delay': `${index * 0.05}s` }}
                    tabIndex={0}
                  >
                    <IconComponent className="nav-link-icon" />
                    <span>{item.label}</span>
                  </Link>
                )
              })}
              <a
                href="https://youtube.com/@dragdrop-8223?si=QlSqPTNULwQUF1HO"
                target="_blank"
                rel="noopener noreferrer"
                role="menuitem"
                className="nav-link video-link"
                onClick={() => setMobileMenuOpen(false)}
                style={{ '--delay': '0.2s' }}
                tabIndex={0}
              >
                <FaPlayCircle className="nav-link-icon" />
                <span>Watch Video</span>
              </a>
            </div>
          </div>
        </div>
        )}

        {/* Desktop Links */}
        <div className="nav-links desktop-links">
          {navItems.map((item) => {
            const IconComponent = item.icon
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`nav-link ${isActive(item.path) ? 'active' : ''}`}
              >
                <IconComponent className="nav-link-icon" />
                <span>{item.label}</span>
              </Link>
            )
          })}
          <a
            href="https://youtube.com/@dragdrop-8223?si=QlSqPTNULwQUF1HO"
            target="_blank"
            rel="noopener noreferrer"
            className="nav-link video-link"
          >
            <FaPlayCircle className="nav-link-icon" />
            <span>Watch Video</span>
          </a>
        </div>
      </div>
    </nav>
  )
}
