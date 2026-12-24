import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';

const EASING = [0.22, 1, 0.36, 1];

export default function WelcomeScreen({ isVisible, onEnter, lang, onLangChange, t }) {
  useEffect(() => {
    if (!isVisible) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousOverflow || '';
    };
  }, [isVisible]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.28, ease: EASING }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050506] px-6 text-center"
        >
          {/* Language switcher top-left */}
          <div className="absolute top-4 left-4 sm:top-6 sm:left-6">
            <div
              role="group"
              aria-label="Language switcher"
              className="inline-flex items-center rounded-md border border-white/[0.1] bg-[#161619] p-0.5 text-xs font-medium tracking-wide"
            >
              <button
                type="button"
                onClick={() => onLangChange('eng')}
                className={`rounded px-2.5 py-1 transition-colors ${
                  lang === 'eng'
                    ? 'bg-[#C86D51] text-[#0E0E10]'
                    : 'text-[#9A9AA0] hover:text-[#EAEAE6]'
                }`}
              >
                ENG
              </button>
              <button
                type="button"
                onClick={() => onLangChange('ua')}
                className={`rounded px-2.5 py-1 transition-colors ${
                  lang === 'ua'
                    ? 'bg-[#C86D51] text-[#0E0E10]'
                    : 'text-[#9A9AA0] hover:text-[#EAEAE6]'
                }`}
              >
                UA
              </button>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.35, ease: EASING }}
            className="flex max-w-md flex-col items-center"
          >
            <img
              src={`${import.meta.env.BASE_URL}logo.png`}
              alt={t.brand}
              className="h-36 w-36 object-contain sm:h-44 sm:w-44"
            />

            <h1 className="font-editorial mt-4 text-3xl tracking-tight text-[#EAEAE6] sm:text-4xl">
              {t.welcomeTitle}
            </h1>

            <p className="mt-2.5 max-w-sm text-sm leading-relaxed text-[#9A9AA0]">
              {t.welcomeSubtitle}
            </p>

            <button
              type="button"
              onClick={onEnter}
              className="mt-8 inline-flex items-center gap-2 rounded-md border border-[#C86D51] bg-[#C86D51] px-6 py-2.5 text-sm font-medium text-[#0E0E10] transition-colors hover:bg-[#d47a5e]"
            >
              <span>{t.enterSite}</span>
              <ChevronRight className="h-4 w-4" />
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
