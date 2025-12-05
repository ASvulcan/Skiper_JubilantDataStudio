import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import logo from '../../assets/img/logo_.svg';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Our Expertise', path: '/vision' },
    { name: 'Contact', path: '/contact' },
  ];

  const isHomePage = location.pathname === '/';

  const navbarStyles = {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1000,
    padding: scrolled ? '12px 0' : '20px 0',
    background: isHomePage && !scrolled 
      ? 'transparent' 
      : 'rgba(255, 255, 255, 0.95)',
    backdropFilter: scrolled || !isHomePage ? 'blur(20px)' : 'none',
    borderBottom: scrolled || !isHomePage ? '1px solid rgba(0, 0, 0, 0.08)' : 'none',
    boxShadow: scrolled || !isHomePage ? '0 2px 20px rgba(0, 0, 0, 0.05)' : 'none',
    transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
  };

  const containerStyles = {
    maxWidth: '1400px',
    margin: '0 auto',
    padding: '0 24px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  };

  const logoContainerStyles = {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    textDecoration: 'none',
  };

  const brandTextStyles = {
    color: isHomePage && !scrolled ? '#ffffff' : '#1a1a2e',
    fontSize: '1.25rem',
    fontWeight: '600',
    letterSpacing: '-0.01em',
    transition: 'color 0.3s ease',
  };

  const desktopNavStyles = {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  };

  const linkStyles = {
    position: 'relative',
    padding: '10px 20px',
    color: isHomePage && !scrolled ? 'rgba(255, 255, 255, 0.9)' : 'rgba(26, 26, 46, 0.7)',
    textDecoration: 'none',
    fontSize: '0.95rem',
    fontWeight: '500',
    letterSpacing: '0.02em',
    borderRadius: '8px',
    transition: 'color 0.3s ease',
  };

  const activeLinkStyles = {
    ...linkStyles,
    color: isHomePage && !scrolled ? '#ffffff' : '#6366f1',
  };

  const hamburgerStyles = {
    display: 'none',
    flexDirection: 'column',
    gap: '5px',
    cursor: 'pointer',
    padding: '10px',
    zIndex: 1001,
  };

  const hamburgerLineStyles = {
    width: '24px',
    height: '2px',
    background: isHomePage && !scrolled ? '#ffffff' : '#1a1a2e',
    borderRadius: '2px',
    transition: 'all 0.3s ease',
  };

  const mobileMenuStyles = {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'rgba(255, 255, 255, 0.98)',
    backdropFilter: 'blur(20px)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '20px',
    zIndex: 999,
  };

  const mobileLinkStyles = {
    color: '#1a1a2e',
    textDecoration: 'none',
    fontSize: '1.5rem',
    fontWeight: '500',
    letterSpacing: '0.05em',
    padding: '15px 30px',
  };

  return (
    <>
      <motion.nav
        style={navbarStyles}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <div style={containerStyles}>
          <Link to="/" style={logoContainerStyles}>
            <motion.img
              src={logo}
              alt="Logo"
              style={{ 
                width: '50px', 
                height: '50px',
                filter: isHomePage && !scrolled ? 'brightness(0) invert(1)' : 'none'
              }}
              whileHover={{ scale: 1.05, rotate: 5 }}
              transition={{ type: 'spring', stiffness: 300 }}
            />
            <motion.span 
              style={brandTextStyles}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              Jubilant Data Studio
            </motion.span>
          </Link>

          <div style={desktopNavStyles} className="desktop-nav">
            {navLinks.map((link, index) => (
              <motion.div
                key={link.path}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index + 0.3 }}
              >
                <Link
                  to={link.path}
                  style={location.pathname === link.path ? activeLinkStyles : linkStyles}
                >
                  <motion.span
                    whileHover={{ color: '#6366f1' }}
                    transition={{ duration: 0.2 }}
                  >
                    {link.name}
                  </motion.span>
                  {location.pathname === link.path && (
                    <motion.div
                      layoutId="activeIndicator"
                      style={{
                        position: 'absolute',
                        bottom: '4px',
                        left: '20px',
                        right: '20px',
                        height: '2px',
                        background: 'linear-gradient(90deg, #6366f1, #a855f7)',
                        borderRadius: '1px',
                      }}
                      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    />
                  )}
                </Link>
              </motion.div>
            ))}
          </div>

          <motion.div
            style={hamburgerStyles}
            className="hamburger"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            whileTap={{ scale: 0.9 }}
          >
            <motion.span
              style={hamburgerLineStyles}
              animate={{
                rotate: mobileMenuOpen ? 45 : 0,
                y: mobileMenuOpen ? 7 : 0,
                background: mobileMenuOpen ? '#1a1a2e' : hamburgerLineStyles.background,
              }}
            />
            <motion.span
              style={hamburgerLineStyles}
              animate={{ 
                opacity: mobileMenuOpen ? 0 : 1,
                background: mobileMenuOpen ? '#1a1a2e' : hamburgerLineStyles.background,
              }}
            />
            <motion.span
              style={hamburgerLineStyles}
              animate={{
                rotate: mobileMenuOpen ? -45 : 0,
                y: mobileMenuOpen ? -7 : 0,
                background: mobileMenuOpen ? '#1a1a2e' : hamburgerLineStyles.background,
              }}
            />
          </motion.div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            style={mobileMenuStyles}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {navLinks.map((link, index) => (
              <motion.div
                key={link.path}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ delay: index * 0.1 }}
              >
                <Link
                  to={link.path}
                  style={mobileLinkStyles}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <motion.span
                    whileHover={{ 
                      color: '#6366f1',
                      x: 10 
                    }}
                    transition={{ duration: 0.2 }}
                  >
                    {link.name}
                  </motion.span>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (min-width: 769px) {
          .hamburger { display: none !important; }
        }
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .hamburger { display: flex !important; }
        }
      `}</style>
    </>
  );
}
