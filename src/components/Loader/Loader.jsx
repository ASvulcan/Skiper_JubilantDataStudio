import { motion, AnimatePresence } from 'framer-motion';

const loaderContainerStyles = {
  position: 'fixed',
  inset: 0,
  zIndex: 9999,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  background: 'linear-gradient(135deg, #ffffff 0%, #f8f9fc 50%, #f0f2f8 100%)',
  overflow: 'hidden',
};

const orbitStyles = {
  position: 'absolute',
  borderRadius: '50%',
  border: '1px solid rgba(99, 102, 241, 0.3)',
};

const particleStyles = {
  position: 'absolute',
  width: '6px',
  height: '6px',
  borderRadius: '50%',
  background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
  boxShadow: '0 0 20px rgba(99, 102, 241, 0.8)',
};

const textStyles = {
  color: '#1a1a2e',
  fontSize: '1.2rem',
  fontWeight: '300',
  letterSpacing: '0.3em',
  textTransform: 'uppercase',
  marginTop: '80px',
};

const progressBarContainerStyles = {
  width: '200px',
  height: '2px',
  background: 'rgba(99, 102, 241, 0.15)',
  borderRadius: '4px',
  marginTop: '20px',
  overflow: 'hidden',
};

const progressBarStyles = {
  height: '100%',
  background: 'linear-gradient(90deg, #6366f1, #8b5cf6, #a855f7)',
  borderRadius: '4px',
};

export default function Loader() {
  const orbits = [
    { size: 80, duration: 3, delay: 0 },
    { size: 120, duration: 4, delay: 0.2 },
    { size: 160, duration: 5, delay: 0.4 },
  ];

  return (
    <AnimatePresence>
      <motion.div
        style={loaderContainerStyles}
        initial={{ opacity: 1 }}
        exit={{ 
          opacity: 0,
          scale: 1.1,
          filter: 'blur(10px)'
        }}
        transition={{ duration: 0.8, ease: 'easeInOut' }}
      >
        {orbits.map((orbit, index) => (
          <motion.div
            key={index}
            style={{
              ...orbitStyles,
              width: `${orbit.size}px`,
              height: `${orbit.size}px`,
            }}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ 
              opacity: 1, 
              scale: 1,
              rotate: 360
            }}
            transition={{
              opacity: { duration: 0.5, delay: orbit.delay },
              scale: { duration: 0.5, delay: orbit.delay },
              rotate: { 
                duration: orbit.duration, 
                repeat: Infinity, 
                ease: 'linear' 
              }
            }}
          >
            <motion.div
              style={{
                ...particleStyles,
                top: '-3px',
                left: '50%',
                transform: 'translateX(-50%)',
              }}
              animate={{
                boxShadow: [
                  '0 0 10px rgba(99, 102, 241, 0.5)',
                  '0 0 30px rgba(99, 102, 241, 1)',
                  '0 0 10px rgba(99, 102, 241, 0.5)',
                ]
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: 'easeInOut'
              }}
            />
          </motion.div>
        ))}

        <motion.div
          style={{
            width: '12px',
            height: '12px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #6366f1, #a855f7)',
            boxShadow: '0 0 40px rgba(99, 102, 241, 0.8)',
          }}
          animate={{
            scale: [1, 1.3, 1],
            boxShadow: [
              '0 0 20px rgba(99, 102, 241, 0.5)',
              '0 0 50px rgba(139, 92, 246, 1)',
              '0 0 20px rgba(99, 102, 241, 0.5)',
            ]
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
        />

        <motion.span
          style={textStyles}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          Loading
        </motion.span>

        <motion.div
          style={progressBarContainerStyles}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <motion.div
            style={progressBarStyles}
            initial={{ width: '0%' }}
            animate={{ width: '100%' }}
            transition={{ 
              duration: 1.8, 
              ease: 'easeInOut',
              delay: 0.3
            }}
          />
        </motion.div>

        {[...Array(15)].map((_, i) => (
          <motion.div
            key={`dot-${i}`}
            style={{
              position: 'absolute',
              width: '3px',
              height: '3px',
              borderRadius: '50%',
              background: 'rgba(99, 102, 241, 0.4)',
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              opacity: [0.2, 0.8, 0.2],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 2 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </motion.div>
    </AnimatePresence>
  );
}
