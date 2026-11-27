import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart } from 'lucide-react';
import { LETTER_LINES } from '@/data/content';

export default function LoveLetter() {
  const ref = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [visibleLines, setVisibleLines] = useState(0);

  useEffect(() => {
    if (!open) {
      setVisibleLines(0);
      return;
    }

    let i = 0;

    const interval = window.setInterval(() => {
      i++;
      setVisibleLines(i);

      if (i >= LETTER_LINES.length) {
        window.clearInterval(interval);
      }
    }, 380);

    return () => window.clearInterval(interval);
  }, [open]);

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex items-center justify-center px-4 sm:px-5 py-20 overflow-x-hidden"
    >
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_50%_50%,rgba(245,69,111,0.18),transparent_65%)]" />

      <div className="relative z-10 w-full max-w-lg mx-auto text-center">

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="font-display text-3xl sm:text-5xl font-semibold rose-gradient-text text-glow mb-3"
        >
          Sevgi xati 💌
        </motion.h2>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-body text-rose-100/80 text-sm sm:text-base mb-12"
        >
          Konvertni ochish uchun bosing.
        </motion.p>

        {/* Envelope stage */}
        <div
          className="relative mx-auto h-[430px] sm:h-[400px] w-full max-w-md overflow-visible"
          style={{ perspective: '1200px' }}
        >

          {/* Envelope body */}
          <motion.div
            className="absolute inset-x-0 top-12 bottom-12 rounded-lg shadow-2xl shadow-rose-950/50"
            style={{ transformStyle: 'preserve-3d' }}
            animate={
              open
                ? { y: 8, scale: 0.98 }
                : { y: 0, scale: 1 }
            }
            transition={{ duration: 0.5 }}
          >

            {/* Back panel */}
            <div className="absolute inset-0 rounded-lg bg-gradient-to-b from-rose-700 to-rose-950" />

            {/* Letter */}
            <AnimatePresence>
              {open && (
                <motion.div
                  initial={{
                    y: 50,
                    opacity: 0,
                    scale: 0.95,
                  }}
                  animate={{
                    y: -125,
                    opacity: 1,
                    scale: 1,
                  }}
                  exit={{
                    y: 30,
                    opacity: 0,
                    scale: 0.95,
                  }}
                  transition={{
                    duration: 0.8,
                    ease: 'easeOut',
                  }}
                  className="absolute left-0 right-0 mx-auto top-2 z-30 w-[94%] max-w-[440px] rounded-md bg-[#fff5ed] text-[#3d2029] shadow-2xl p-4 sm:p-6 text-left"
                >

                  {/* Top decoration */}
                  <div className="text-center mb-3">
                    <Heart className="inline-block h-6 w-6 text-rose-500 fill-rose-400" />
                  </div>

                  {/* Letter text */}
                  <div className="font-script text-base sm:text-xl leading-relaxed space-y-2 max-h-[260px] overflow-y-auto overflow-x-hidden break-words whitespace-normal">

                    {LETTER_LINES.slice(0, visibleLines).map((line, i) => (
                      <motion.p
                        key={i}
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.4 }}
                        className={`max-w-full break-words ${line === '' ? 'h-2' : ''}`}
                      >
                        {line}
                      </motion.p>
                    ))}

                  </div>

                  {/* Bottom decoration */}
                  <div className="text-center mt-4">
                    <Heart className="inline-block h-5 w-5 text-rose-500 fill-rose-400" />
                  </div>

                </motion.div>
              )}
            </AnimatePresence>

            {/* Envelope front pocket */}
            <div className="absolute inset-x-0 bottom-0 z-20 h-1/2 rounded-b-lg bg-gradient-to-b from-rose-600 to-rose-900" />

            {/* Envelope triangle */}
            <div
              className="absolute inset-x-0 bottom-0 z-20 h-1/2 bg-gradient-to-b from-rose-500 to-rose-800"
              style={{
                clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
              }}
            />

            {/* Heart seal */}
            {!open && (
              <motion.button
                onClick={() => setOpen(true)}
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.92 }}
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-30 h-16 w-16 rounded-full bg-gradient-to-br from-rose-400 to-rose-800 flex items-center justify-center shadow-xl ring-2 ring-rose-200/50"
                aria-label="Xatni ochish"
              >
                <motion.span
                  animate={{ scale: [1, 1.15, 1] }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                  }}
                >
                  <Heart className="h-8 w-8 text-white fill-rose-200" />
                </motion.span>
              </motion.button>
            )}

            {/* Envelope flap */}
            <motion.div
              className="absolute inset-x-0 top-0 z-40 h-1/2 origin-top bg-gradient-to-b from-rose-400 to-rose-700"
              style={{
                clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                transformStyle: 'preserve-3d',
                transformOrigin: 'top',
              }}
              animate={
                open
                  ? { rotateX: -175 }
                  : { rotateX: 0 }
              }
              transition={{
                duration: 0.8,
                ease: 'easeInOut',
              }}
            />

          </motion.div>

          {/* Floating hearts */}
          {open && (
            <div className="pointer-events-none absolute inset-0 z-50 overflow-visible">

              {Array.from({ length: 12 }).map((_, i) => {
                const x = (Math.random() - 0.5) * 240;
                const y = -70 - Math.random() * 180;
                const size = 12 + Math.random() * 12;

                return (
                  <motion.div
                    key={i}
                    className="absolute left-1/2 top-1/2"
                    initial={{
                      x: 0,
                      y: 0,
                      opacity: 0,
                      scale: 0,
                    }}
                    animate={{
                      x,
                      y,
                      opacity: [0, 1, 0],
                      scale: [0.5, 1.2, 0.5],
                    }}
                    transition={{
                      duration: 2.4,
                      delay: 0.3 + i * 0.12,
                      repeat: Infinity,
                      repeatDelay: 0.5,
                    }}
                  >
                    <Heart
                      size={size}
                      className="text-rose-300 fill-rose-400"
                    />
                  </motion.div>
                );
              })}

            </div>
          )}

        </div>

        {/* Close button */}
        <AnimatePresence>
          {open && (
            <motion.button
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ delay: 0.5 }}
              onClick={() => setOpen(false)}
              className="relative z-50 mt-4 rounded-full border border-rose-300/30 bg-rose-500/20 hover:bg-rose-500/40 px-8 py-3 text-sm text-rose-50 transition-colors"
            >
              Yopish ❤️
            </motion.button>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}