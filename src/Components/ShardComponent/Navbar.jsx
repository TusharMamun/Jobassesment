import React, { useState } from 'react'
import Container from '../Container'
import { Link } from 'react-router'

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  // Close menu when a link is clicked
  const handleLinkClick = () => {
    setIsMobileMenuOpen(false)
  }

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <Container>
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link to={'/'} className="text-2xl font-bold text-gray-800 hover:text-gray-600 transition-colors">
              Floka
            </Link>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-gray-700 hover:text-gray-900 font-medium transition-colors">
              Home
            </Link>
            <Link to="/portfolio" className="text-gray-700 hover:text-gray-900 font-medium transition-colors">
              Portfolio
            </Link>
            <Link to="/blog" className="text-gray-700 hover:text-gray-900 font-medium transition-colors">
              Blog
            </Link>
          </div>

          {/* Contact Info - Desktop */}
          <div className="hidden md:flex items-center">
            <a href="mailto:info@floka.com" className="text-gray-700 hover:text-gray-900 font-medium transition-colors">
              info@floka.com
            </a>
          </div>

          {/* Mobile Menu Button (Hamburger) */}
          <div className="md:hidden">
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-gray-700 hover:text-gray-900 focus:outline-none p-2 rounded-lg hover:bg-gray-100 transition-colors"
              aria-label="Toggle menu"
            >
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMobileMenuOpen ? (
                  // Close icon (X)
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  // Hamburger icon
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className={`md:hidden transition-all duration-300 ease-in-out ${isMobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}`}>


            <input placeholder='keywords' type='text'></input>
          <div className="px-2 pt-2 pb-3 space-y-1 border-t border-gray-100">
            <Link 
              to="/" 
              onClick={handleLinkClick}
              className="block px-3 py-2 text-gray-700 hover:text-gray-900 hover:bg-gray-50 font-medium rounded-md transition-colors"
            >
              Home
            </Link>
            <Link 
              to="/portfolio" 
              onClick={handleLinkClick}
              className="block px-3 py-2 text-gray-700 hover:text-gray-900 hover:bg-gray-50 font-medium rounded-md transition-colors"
            >
              Portfolio
            </Link>
            <Link 
              to="/blog" 
              onClick={handleLinkClick}
              className="block px-3 py-2 text-gray-700 hover:text-gray-900 hover:bg-gray-50 font-medium rounded-md transition-colors"
            >
              Blog
            </Link>
            <a 
              href="mailto:info@floka.com" 
              onClick={handleLinkClick}
              className="block px-3 py-2 text-gray-700 hover:text-gray-900 hover:bg-gray-50 font-medium rounded-md transition-colors"
            >
              info@floka.com
            </a>
          </div>
        </div>
      </Container>
    </nav>
  )
}

export default Navbar