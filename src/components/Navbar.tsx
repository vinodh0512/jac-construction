import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import logoImg from '../assets/jac_logo.png';
import TopBar from './TopBar';

const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  useEffect(() => {
    const handleScroll = () => {
      // Scrolled state
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Progress bar logic
      const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrolled = (winScroll / height) * 100;
      const bar = document.getElementById("scrollBar");
      if (bar) {
        bar.style.width = scrolled + "%";
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menu on route change
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  // Prevent background scrolling when the menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMenuOpen]);

  const isHomePage = location.pathname === '/';

  return (
    <>
      {isHomePage && <TopBar />}
      <div className="scroll-progress-container">
        <div className="scroll-progress-bar" id="scrollBar"></div>
      </div>
      <nav className={isScrolled || !isHomePage ? 'scrolled' : ''}>
        <div className="container">
          <div className="logo-container">
            <Link to="/">
              <img src={logoImg} alt="JAC Construction" className="logo" />
            </Link>
          </div>

          {/* Mobile Menu Overlay Header (Visible only when menu is open) */}
          {isMenuOpen && (
            <div className="mobile-menu-header">
               <img src={logoImg} alt="JAC Construction" className="logo" />
            </div>
          )}

          {/* Desktop & Mobile Menu */}
          <ul className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
            <li>
              <Link to="/" className={isHomePage ? 'active' : ''}>Home</Link>
            </li>
            <li>
              <Link to="/about" className={location.pathname === '/about' ? 'active' : ''}>About Us</Link>
            </li>

            <li>
              <Link to="/portfolio" className={location.pathname === '/portfolio' ? 'active' : ''}>Projects</Link>
            </li>
            <li>
              <Link to="/contact" className={location.pathname === '/contact' ? 'active' : ''}>
                Contact
              </Link>
            </li>
            
            {/* Architectural detail for mobile menu */}
            <div className="menu-footer-detail">
              <p>PRECISION IN EVERY PIXEL</p>
              <div className="accent-line"></div>
            </div>
          </ul>

          {/* Hamburger Toggle */}
          <div className={`menu-toggle ${isMenuOpen ? 'active' : ''}`} onClick={toggleMenu}>
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
