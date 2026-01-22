import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface IntroLoaderProps {
  onComplete: () => void;
}

export function IntroLoader({ onComplete }: IntroLoaderProps) {
  const [phase, setPhase] = useState<'typing' | 'loading' | 'complete'>('typing');
  const [displayText, setDisplayText] = useState('');
  const fullText = 'Anjali Kumbhar';
  const subtitle = 'Full-Stack & AI Developer';

  useEffect(() => {
    // Typing effect for name
    let currentIndex = 0;
    const typeInterval = setInterval(() => {
      if (currentIndex <= fullText.length) {
        setDisplayText(fullText.slice(0, currentIndex));
        currentIndex++;
      } else {
        clearInterval(typeInterval);
        setTimeout(() => setPhase('loading'), 500);
      }
    }, 100);

    return () => clearInterval(typeInterval);
  }, []);

  useEffect(() => {
    if (phase === 'loading') {
      const timer = setTimeout(() => {
        setPhase('complete');
        setTimeout(onComplete, 800);
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [phase, onComplete]);

  return (
    <AnimatePresence>
      {phase !== 'complete' && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[60] flex flex-col items-center justify-center bg-background"
        >
          {/* Animated background mesh */}
          <div className="absolute inset-0 bg-gradient-mesh opacity-50" />
          
          {/* Floating orbs */}
          <motion.div
            className="absolute w-64 h-64 rounded-full blur-[100px]"
            style={{ background: 'hsl(var(--glow-primary) / 0.3)' }}
            animate={{
              x: [0, 50, -30, 0],
              y: [0, -30, 50, 0],
              scale: [1, 1.2, 0.9, 1],
            }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            className="absolute w-48 h-48 rounded-full blur-[80px]"
            style={{ background: 'hsl(var(--glow-accent) / 0.3)' }}
            animate={{
              x: [0, -40, 60, 0],
              y: [0, 60, -40, 0],
              scale: [1, 0.8, 1.1, 1],
            }}
            transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          />

          {/* Main content */}
          <div className="relative z-10 text-center">
            {/* Name with typing effect */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <h1 className="text-5xl md:text-7xl font-display font-bold gradient-text mb-4">
                {displayText}
                <motion.span
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ duration: 0.8, repeat: Infinity }}
                  className="inline-block w-1 h-12 md:h-16 ml-2 bg-primary align-middle"
                />
              </h1>
            </motion.div>

            {/* Subtitle */}
            <AnimatePresence>
              {phase === 'loading' && (
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  className="text-lg md:text-xl text-muted-foreground font-medium"
                >
                  {subtitle}
                </motion.p>
              )}
            </AnimatePresence>

            {/* Loading indicator */}
            <AnimatePresence>
              {phase === 'loading' && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.4, delay: 0.3 }}
                  className="mt-12 flex items-center justify-center gap-2"
                >
                  {[0, 1, 2].map((i) => (
                    <motion.div
                      key={i}
                      className="w-2 h-2 rounded-full bg-primary"
                      animate={{
                        y: [-5, 5, -5],
                        opacity: [0.5, 1, 0.5],
                      }}
                      transition={{
                        duration: 0.8,
                        repeat: Infinity,
                        delay: i * 0.15,
                      }}
                    />
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Corner decorations */}
          <div className="absolute top-8 left-8 w-16 h-16 border-l-2 border-t-2 border-primary/30" />
          <div className="absolute top-8 right-8 w-16 h-16 border-r-2 border-t-2 border-primary/30" />
          <div className="absolute bottom-8 left-8 w-16 h-16 border-l-2 border-b-2 border-primary/30" />
          <div className="absolute bottom-8 right-8 w-16 h-16 border-r-2 border-b-2 border-primary/30" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
