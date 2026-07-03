import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const SplashScreen = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    // Phase 0: 0s to 3s (White background, beating logo)
    // Phase 1: 3s to 4.2s (Colored circles burst out)
    // Exit at 4.2s
    const t1 = setTimeout(() => setPhase(1), 3000);
    const t2 = setTimeout(() => setIsVisible(false), 4200);
    
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: '#ffffff',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 9999,
            overflow: 'hidden'
          }}
        >
          {/* Burst Circles that pop out to cover the screen */}
          {phase === 1 && (
            <>
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 50 }}
                transition={{ duration: 0.8, ease: "easeInOut" }}
                style={{
                  position: 'absolute',
                  width: '100px',
                  height: '100px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--gold)',
                  zIndex: 20
                }}
              />
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 50 }}
                transition={{ duration: 0.8, delay: 0.15, ease: "easeInOut" }}
                style={{
                  position: 'absolute',
                  width: '100px',
                  height: '100px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--green)',
                  zIndex: 21
                }}
              />
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 50 }}
                transition={{ duration: 0.8, delay: 0.3, ease: "easeInOut" }}
                style={{
                  position: 'absolute',
                  width: '100px',
                  height: '100px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--navy)',
                  zIndex: 22
                }}
              />
            </>
          )}

          {/* Logo and Text Content */}
          <div style={{ position: 'relative', zIndex: 10, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <motion.img
              src="/Logo2.webp"
              alt="NYTD Logo"
              fetchPriority="high"
              animate={{ 
                scale: [1, 1.15, 1],
              }}
              transition={{ 
                repeat: Infinity, duration: 0.8, ease: 'easeInOut' 
              }}
              style={{ 
                width: '150px', 
                height: '150px', 
                objectFit: 'contain', 
                marginBottom: '24px',
                borderRadius: '50%'
              }}
            />
            
            <motion.h1
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              style={{
                color: 'var(--navy)',
                fontFamily: 'var(--font-anchor)',
                fontSize: '3rem',
                letterSpacing: '-0.02em',
                margin: 0
              }}
            >
              NYTD
            </motion.h1>
            
            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              style={{
                color: 'var(--green)',
                fontWeight: 600,
                fontSize: '1rem',
                textTransform: 'uppercase',
                letterSpacing: '0.15em',
                marginTop: '12px',
                marginBottom: '40px'
              }}
            >
              Next Gen Youth
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SplashScreen;
