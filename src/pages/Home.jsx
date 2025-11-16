import { useState } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import './Home.css'
import manageVideo from '../assets/images/manage.mp4'
import { 
  FaBox, 
  FaFileInvoice, 
  FaUsers, 
  FaChartBar, 
  FaShoppingCart, 
  FaRocket,
  FaCloud,
  FaShieldAlt,
  FaArrowRight,
  FaCheckCircle
} from 'react-icons/fa'

// Rupee Icon Component
const RupeeIcon = ({ className, style }) => (
  <svg 
    className={className} 
    style={style}
    viewBox="0 0 24 24" 
    fill="currentColor" 
    xmlns="http://www.w3.org/2000/svg"
  >
    <text x="12" y="18" fontSize="20" fontWeight="bold" textAnchor="middle" fill="currentColor" fontFamily="Arial, sans-serif">₹</text>
  </svg>
)

const WORKSPACE_URL = 'https://app.draganddrop.in'

const SOFTWARE_SOLUTIONS = [
  { 
    icon: FaBox, 
    name: 'Inventory Management', 
    color: '#3b82f6',
    description: 'Track stock levels, manage suppliers, and optimize inventory in real-time'
  },
  { 
    icon: FaFileInvoice, 
    name: 'Billing & Invoicing', 
    color: '#8b5cf6',
    description: 'Generate professional invoices, track payments, and manage billing cycles'
  },
  { 
    icon: FaUsers, 
    name: 'Customer Management', 
    color: '#06b6d4',
    description: 'Manage customer data, purchase history, and build lasting relationships'
  },
  { 
    icon: FaChartBar, 
    name: 'Analytics & Reports', 
    color: '#10b981',
    description: 'Get insights into sales, profits, and business performance'
  },
  { 
    icon: FaShoppingCart, 
    name: 'Point of Sale', 
    color: '#f59e0b',
    description: 'Streamlined POS system for quick and efficient transactions'
  },
  { 
    icon: RupeeIcon, 
    name: 'Financial Management', 
    color: '#ef4444',
    description: 'Track expenses, manage accounts, and monitor cash flow'
  },
]

const FEATURES = [
  {
    title: 'Enterprise-Grade Security',
    description: 'Bank-level encryption and compliance standards to keep your business data secure and protected.',
    icon: FaShieldAlt,
  },
  {
    title: 'Scalable Infrastructure',
    description: 'Built to grow with your business. From startup to enterprise, scale seamlessly without disruption.',
    icon: FaRocket,
  },
  {
    title: 'Cloud-First Architecture',
    description: 'Access your business data from anywhere, anytime. Fully cloud-based with 99.9% uptime guarantee.',
    icon: FaCloud,
  },
]

const BENEFITS = [
  'No credit card required',
  'Full access to all features',
  'Setup in under 5 minutes',
  '24/7 support available'
]

export default function Home() {
  return (
    <div className="homepage-new">
      <Navbar />
      <main className="home-main-new">
        {/* Hero Section */}
        <section className="hero-new">
          <div className="hero-content">
            <div className="hero-text">
              <div className="hero-badge">Complete Business Software Solutions</div>
              <h1 className="hero-title-new">
                <span className="drag-text">Drag</span> your Data &{' '}
                <span className="drop-text">Drop</span> your Power
              </h1>
              <p className="hero-description-new">
                All-in-one software solution for inventory management, billing, customer relations, and more. 
                Streamline your operations and grow your business with our comprehensive management platform.
              </p>
              <div className="hero-benefits">
                {BENEFITS.map((benefit, index) => (
                  <div key={index} className="benefit-item">
                    <FaCheckCircle className="benefit-icon" />
                    <span>{benefit}</span>
                  </div>
                ))}
              </div>
              <div className="hero-actions-new">
                <a 
                  href={WORKSPACE_URL} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="btn-primary-new"
                >
                  Start Free Trial
                  <FaArrowRight className="btn-icon" />
                </a>
                <Link to="/features" className="btn-secondary-new">
                  Explore Features
                </Link>
              </div>
            </div>
            <div className="hero-visual-new">
              <div className="desktop-frame">
                <div className="desktop-screen">
                  <div className="desktop-screen-content">
                    <div className="desktop-top-bar">
                      <div className="desktop-dots">
                        <span className="dot dot-red"></span>
                        <span className="dot dot-yellow"></span>
                        <span className="dot dot-green"></span>
                      </div>
                      <div className="desktop-url-bar">
                        <span className="url-text">draganddrop.in</span>
                      </div>
                    </div>
                    <div className="desktop-video-container">
                      <video 
                        src={manageVideo} 
                        autoPlay 
                        loop 
                        muted 
                        playsInline
                        className="hero-video"
                        aria-label="Business Management Software Demo"
                      />
                    </div>
                  </div>
                </div>
                <div className="desktop-base"></div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="features-section">
          <div className="container-new">
            <div className="section-header-new">
              <span className="section-badge">Why Choose Us</span>
              <h2>Enterprise-Ready Solutions</h2>
              <p>Built for businesses that demand reliability, security, and performance</p>
            </div>
            <div className="features-grid">
              {FEATURES.map((feature, index) => {
                const IconComponent = feature.icon
                return (
                  <div key={feature.title} className="feature-card" style={{ '--delay': `${index * 0.1}s` }}>
                    <div className="feature-icon-wrapper">
                      <IconComponent className="feature-icon" />
                    </div>
                    <h3>{feature.title}</h3>
                    <p>{feature.description}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Software Solutions Showcase */}
        <section className="solutions-showcase">
          <div className="container-new">
            <div className="showcase-header">
              <span className="section-badge">Our Solutions</span>
              <h2>Complete Software Suite for Your Business</h2>
              <p>All the tools you need to manage inventory, billing, customers, and more</p>
            </div>
            <div className="solutions-grid">
              {SOFTWARE_SOLUTIONS.map((solution, index) => {
                const IconComponent = solution.icon
                return (
                  <div 
                    key={solution.name} 
                    className="solution-card" 
                    style={{ '--accent': solution.color, '--delay': `${index * 0.05}s` }}
                  >
                    <div className="solution-card-header">
                      <div className="solution-icon-wrapper" style={{ backgroundColor: `${solution.color}15` }}>
                        <IconComponent className="solution-icon" style={{ color: solution.color }} />
                      </div>
                      <div className="solution-badge" style={{ backgroundColor: `${solution.color}10`, color: solution.color }}>
                        {solution.name}
                      </div>
                    </div>
                    <div className="solution-card-body">
                      <h4>{solution.name}</h4>
                      <p>{solution.description}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="cta-section-new">
          <div className="container-new">
            <div className="cta-content-new">
              <h2>Ready to Transform Your Business?</h2>
              <p>Join thousands of businesses using our software solutions</p>
              <div className="cta-buttons">
                <a 
                  href={WORKSPACE_URL} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="btn-cta-primary"
                >
                  Start Free Trial
                  <FaArrowRight className="btn-icon" />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
