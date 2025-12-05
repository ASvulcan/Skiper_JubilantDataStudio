import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import Sample1 from '../../assets/img/sample2.jpeg';

const heroContainerStyles = {
  position: 'relative',
  width: '100%',
  height: '100vh',
  overflow: 'hidden',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
};

const backgroundStyles = {
  position: 'absolute',
  inset: 0,
  width: '100%',
  height: '120%',
  objectFit: 'cover',
  filter: 'brightness(0.5)',
};

const overlayStyles = {
  position: 'absolute',
  inset: 0,
  background: 'linear-gradient(135deg, rgba(0, 0, 0, 0.4) 0%, rgba(0, 0, 0, 0.2) 50%, rgba(0, 0, 0, 0.5) 100%)',
};

const contentStyles = {
  position: 'relative',
  zIndex: 10,
  textAlign: 'center',
  maxWidth: '900px',
  padding: '0 20px',
};

const titleStyles = {
  fontSize: 'clamp(2.5rem, 6vw, 5rem)',
  fontWeight: '700',
  color: '#ffffff',
  lineHeight: '1.1',
  marginBottom: '1.5rem',
  letterSpacing: '-0.02em',
};

const subtitleStyles = {
  fontSize: 'clamp(1rem, 2vw, 1.5rem)',
  color: 'rgba(255, 255, 255, 0.9)',
  fontWeight: '300',
  lineHeight: '1.6',
  maxWidth: '700px',
  margin: '0 auto',
};

const accentLineStyles = {
  width: '80px',
  height: '3px',
  background: 'linear-gradient(90deg, #6366f1, #a855f7)',
  margin: '2rem auto',
  borderRadius: '2px',
};

const scrollIndicatorStyles = {
  position: 'absolute',
  bottom: '40px',
  left: '50%',
  transform: 'translateX(-50%)',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: '10px',
  color: 'rgba(255, 255, 255, 0.7)',
  fontSize: '0.8rem',
  letterSpacing: '0.2em',
  textTransform: 'uppercase',
};

const mouseStyles = {
  width: '24px',
  height: '40px',
  border: '2px solid rgba(255, 255, 255, 0.5)',
  borderRadius: '12px',
  display: 'flex',
  justifyContent: 'center',
  paddingTop: '8px',
};

const dotStyles = {
  width: '4px',
  height: '8px',
  background: 'rgba(255, 255, 255, 0.9)',
  borderRadius: '2px',
};

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start']
  });

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 1.1]);

  const titleWords = ['A', 'New', 'Future'];
  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3,
      },
    },
  };

  const child = {
    hidden: { y: 60, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: 'spring',
        damping: 12,
        stiffness: 100,
      },
    },
  };

  return (
    <section ref={ref} style={heroContainerStyles}>
      <motion.img
        src={Sample1}
        alt="Hero Background"
        style={{
          ...backgroundStyles,
          y,
          scale,
        }}
      />
      <div style={overlayStyles} />

      <motion.div style={{ ...contentStyles, opacity }}>
        <motion.div
          variants={container}
          initial="hidden"
          animate="visible"
          style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0.5rem' }}
        >
          {titleWords.map((word, index) => (
            <motion.span
              key={index}
              variants={child}
              style={{
                ...titleStyles,
                display: 'inline-block',
                background: index === 2 ? 'linear-gradient(135deg, #6366f1, #a855f7)' : 'none',
                WebkitBackgroundClip: index === 2 ? 'text' : 'none',
                WebkitTextFillColor: index === 2 ? 'transparent' : 'inherit',
              }}
            >
              {word}
            </motion.span>
          ))}
        </motion.div>

        <motion.div
          style={accentLineStyles}
          initial={{ width: 0, opacity: 0 }}
          animate={{ width: '80px', opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.8 }}
        />

        <motion.p
          style={subtitleStyles}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
        >
          Turning Data into Decisions. Insights into Impact.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 0.8 }}
          style={{ marginTop: '2.5rem' }}
        >
          <motion.a
            href="#about"
            style={{
              display: 'inline-block',
              padding: '16px 40px',
              background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
              color: '#ffffff',
              fontSize: '1rem',
              fontWeight: '500',
              borderRadius: '50px',
              textDecoration: 'none',
              letterSpacing: '0.05em',
              boxShadow: '0 10px 40px rgba(99, 102, 241, 0.4)',
            }}
            whileHover={{ 
              scale: 1.05, 
              boxShadow: '0 15px 50px rgba(99, 102, 241, 0.6)'
            }}
            whileTap={{ scale: 0.98 }}
          >
            Explore More
          </motion.a>
        </motion.div>
      </motion.div>

      <motion.div
        style={scrollIndicatorStyles}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.8 }}
      >
        <span>Scroll</span>
        <div style={mouseStyles}>
          <motion.div
            style={dotStyles}
            animate={{ y: [0, 12, 0] }}
            transition={{ 
              duration: 1.5, 
              repeat: Infinity, 
              ease: 'easeInOut' 
            }}
          />
        </div>
      </motion.div>
    </section>
  );
}
