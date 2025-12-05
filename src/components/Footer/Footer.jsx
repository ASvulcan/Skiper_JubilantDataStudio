import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  FaFacebook,
  FaTwitter,
  FaInstagram,
  FaLinkedin,
  FaWhatsapp,
} from 'react-icons/fa';

const footerStyles = {
  background: 'linear-gradient(180deg, #f8f9fc 0%, #f0f2f8 100%)',
  padding: '80px 20px 30px',
  position: 'relative',
  overflow: 'hidden',
};

const containerStyles = {
  maxWidth: '1200px',
  margin: '0 auto',
};

const gridStyles = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
  gap: '60px',
  marginBottom: '60px',
};

const columnStyles = {
  display: 'flex',
  flexDirection: 'column',
};

const headingStyles = {
  fontSize: '1.2rem',
  fontWeight: '600',
  color: '#1a1a2e',
  marginBottom: '25px',
  letterSpacing: '0.02em',
};

const textStyles = {
  color: 'rgba(26, 26, 46, 0.7)',
  fontSize: '0.95rem',
  lineHeight: '1.8',
  marginBottom: '20px',
};

const socialContainerStyles = {
  display: 'flex',
  gap: '16px',
  marginTop: '10px',
};

const socialIconStyles = {
  width: '44px',
  height: '44px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  background: '#ffffff',
  borderRadius: '12px',
  color: 'rgba(26, 26, 46, 0.7)',
  fontSize: '1.2rem',
  border: '1px solid rgba(99, 102, 241, 0.15)',
  cursor: 'pointer',
  boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)',
};

const linkListStyles = {
  listStyle: 'none',
  padding: 0,
  margin: 0,
  display: 'flex',
  flexDirection: 'column',
  gap: '15px',
};

const linkStyles = {
  color: 'rgba(26, 26, 46, 0.7)',
  textDecoration: 'none',
  fontSize: '0.95rem',
  display: 'flex',
  alignItems: 'center',
  gap: '10px',
};

const bottomStyles = {
  borderTop: '1px solid rgba(99, 102, 241, 0.1)',
  paddingTop: '30px',
  textAlign: 'center',
  color: 'rgba(26, 26, 46, 0.5)',
  fontSize: '0.85rem',
};

const glowOrbStyles = {
  position: 'absolute',
  width: '400px',
  height: '400px',
  borderRadius: '50%',
  background: 'radial-gradient(circle, rgba(99, 102, 241, 0.08) 0%, transparent 70%)',
  top: '-200px',
  right: '-100px',
  pointerEvents: 'none',
};

const socialIcons = [
  { Icon: FaFacebook, label: 'Facebook', href: '#' },
  { Icon: FaTwitter, label: 'Twitter', href: '#' },
  { Icon: FaInstagram, label: 'Instagram', href: '#' },
  { Icon: FaLinkedin, label: 'LinkedIn', href: '#' },
  { Icon: FaWhatsapp, label: 'WhatsApp', href: '#' },
];

const quickLinks = [
  { name: 'Home', path: '/' },
  { name: 'About Us', path: '/about' },
  { name: 'Our Expertise', path: '/vision' },
  { name: 'Contact', path: '/contact' },
];

export default function Footer() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
  };

  return (
    <footer ref={ref} style={footerStyles}>
      <div style={glowOrbStyles} />
      
      <motion.div
        style={containerStyles}
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
      >
        <div style={gridStyles}>
          <motion.div style={columnStyles} variants={itemVariants}>
            <h5 style={headingStyles}>About Us</h5>
            <p style={textStyles}>
              We provide the best data-driven solutions to help your business grow.
              Turning complex data into actionable insights since 2015.
            </p>
            <div style={socialContainerStyles}>
              {socialIcons.map(({ Icon, label, href }, index) => (
                <motion.a
                  key={label}
                  href={href}
                  aria-label={label}
                  style={socialIconStyles}
                  whileHover={{
                    backgroundColor: '#6366f1',
                    color: '#ffffff',
                    borderColor: '#6366f1',
                    scale: 1.1,
                  }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.3 + index * 0.1 }}
                >
                  <Icon />
                </motion.a>
              ))}
            </div>
          </motion.div>

          <motion.div style={columnStyles} variants={itemVariants}>
            <h5 style={headingStyles}>Quick Links</h5>
            <ul style={linkListStyles}>
              {quickLinks.map((link, index) => (
                <motion.li
                  key={link.path}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.4 + index * 0.1 }}
                >
                  <Link to={link.path} style={linkStyles}>
                    <motion.span
                      whileHover={{ color: '#6366f1', x: 8 }}
                      transition={{ duration: 0.2 }}
                      style={{ display: 'flex', alignItems: 'center', gap: '10px' }}
                    >
                      <span style={{ 
                        width: '6px', 
                        height: '6px', 
                        borderRadius: '50%', 
                        background: 'rgba(99, 102, 241, 0.5)' 
                      }} />
                      {link.name}
                    </motion.span>
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div style={columnStyles} variants={itemVariants}>
            <h5 style={headingStyles}>Contact</h5>
            <ul style={linkListStyles}>
              <li style={{ ...textStyles, marginBottom: 0 }}>
                <motion.span
                  whileHover={{ color: '#6366f1' }}
                  style={{ cursor: 'pointer' }}
                >
                  jubilantds@gmail.com
                </motion.span>
              </li>
            </ul>

            <motion.div
              style={{
                marginTop: '30px',
                padding: '20px',
                background: '#ffffff',
                borderRadius: '12px',
                border: '1px solid rgba(99, 102, 241, 0.15)',
                boxShadow: '0 4px 20px rgba(99, 102, 241, 0.08)',
              }}
              whileHover={{
                border: '1px solid rgba(99, 102, 241, 0.3)',
                boxShadow: '0 8px 30px rgba(99, 102, 241, 0.12)',
              }}
            >
              <p style={{ 
                color: 'rgba(26, 26, 46, 0.8)', 
                fontSize: '0.9rem',
                margin: 0,
              }}>
                Ready to transform your data into impact?
              </p>
              <motion.a
                href="/contact"
                style={{
                  display: 'inline-block',
                  marginTop: '12px',
                  color: '#6366f1',
                  fontSize: '0.9rem',
                  fontWeight: '500',
                  textDecoration: 'none',
                }}
                whileHover={{ x: 5 }}
              >
                Let's talk →
              </motion.a>
            </motion.div>
          </motion.div>
        </div>

        <motion.div 
          style={bottomStyles}
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
        >
          <p>© {new Date().getFullYear()} Jubilant Data Studio. All rights reserved.</p>
        </motion.div>
      </motion.div>
    </footer>
  );
}
