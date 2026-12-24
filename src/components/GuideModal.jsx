import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Clock, ChefHat, X, ArrowLeft } from 'lucide-react';
import PortionCalculator, { formatScaledAmount } from './PortionCalculator';

const EASING = [0.22, 1, 0.36, 1];

export default function GuideModal({ roll, lang, t, onClose }) {
  const [portions, setPortions] = useState(1);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    if (roll) {
      setPortions(roll.basePortions || 1);
      setImgError(false);
    }
  }, [roll]);

  useEffect(() => {
    if (!roll) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow || '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [roll, onClose]);

  return (
    <AnimatePresence>
      {roll && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-0 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="guide-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: EASING }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.24, ease: EASING }}
            className="relative z-10 flex h-full w-full max-w-3xl flex-col overflow-hidden bg-[#161619] sm:h-auto sm:max-h-[90vh] sm:rounded-xl sm:border sm:border-white/[0.1]"
          >
            {/* Sticky top bar */}
            <div className="flex h-14 shrink-0 items-center justify-between border-b border-white/[0.08] px-4 sm:px-6">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.12em] text-[#9A9AA0] transition-colors hover:text-[#EAEAE6]"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>{t.backToList}</span>
              </button>

              <button
                type="button"
                onClick={onClose}
                aria-label={t.backToList}
                className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-white/[0.08] text-[#9A9AA0] transition-colors hover:border-white/25 hover:text-[#EAEAE6]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable body */}
            <div className="flex-1 overflow-y-auto">
              {/* Hero Image */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#1D1D21]">
                {!imgError ? (
                  <img
                    src={roll.image}
                    alt={roll.name[lang]}
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-[#1D1D21] text-[#9A9AA0]">
                    <span className="font-editorial text-2xl">
                      {roll.name[lang]}
                    </span>
                  </div>
                )}
              </div>

              <div className="space-y-8 p-5 sm:p-8">
                {/* Title & metadata */}
                <div>
                  <div className="mb-3 flex flex-wrap items-center gap-5 text-xs uppercase tracking-[0.14em] text-[#9A9AA0]">
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-[#C86D51]" />
                      {roll.prepTime} {t.min}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <ChefHat className="h-3.5 w-3.5 text-[#9A9AA0]" />
                      {t.difficulties[roll.difficulty]}
                    </span>
                  </div>

                  <h2
                    id="guide-modal-title"
                    className="font-editorial text-3xl tracking-tight text-[#EAEAE6] sm:text-4xl"
                  >
                    {roll.name[lang]}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#9A9AA0] sm:text-[15px]">
                    {roll.description[lang]}
                  </p>
                </div>

                {/* Portion Calculator */}
                <PortionCalculator
                  portions={portions}
                  onChange={setPortions}
                  t={t}
                  mode={roll.portionMode || 'rolls'}
                />

                {/* Ingredients */}
                <section>
                  <h3 className="mb-4 text-[11px] font-medium uppercase tracking-[0.18em] text-[#C86D51]">
                    {t.ingredients}
                  </h3>
                  <ul className="divide-y divide-white/[0.06] rounded-lg border border-white/[0.08] bg-[#0E0E10]">
                    {roll.ingredients.map((item) => {
                      const unitText = item.unit[lang];
                      const formatted = formatScaledAmount(
                        item.amount,
                        roll.basePortions,
                        portions,
                        unitText
                      );
                      return (
                        <li
                          key={item.id}
                          className="flex items-center justify-between gap-4 px-4 py-3 text-sm"
                        >
                          <span className="text-[#EAEAE6]">{item.name[lang]}</span>
                          <span className="shrink-0 font-medium tabular-nums text-[#EAEAE6]">
                            {formatted}{' '}
                            <span className="text-[#9A9AA0]">{unitText}</span>
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </section>

                {/* Instructions */}
                <section>
                  <h3 className="mb-4 text-[11px] font-medium uppercase tracking-[0.18em] text-[#C86D51]">
                    {t.instructions}
                  </h3>
                  <ol className="space-y-4">
                    {roll.steps[lang].map((stepText, index) => (
                      <li
                        key={index}
                        className="flex gap-4 border-b border-white/[0.06] pb-4 last:border-b-0 last:pb-0"
                      >
                        <span className="mt-0.5 shrink-0 text-xs font-medium tabular-nums text-[#C86D51]">
                          0{index + 1}
                        </span>
                        <p className="text-sm leading-relaxed text-[#EAEAE6]/90">
                          {stepText}
                        </p>
                      </li>
                    ))}
                  </ol>
                </section>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
