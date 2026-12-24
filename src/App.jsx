import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CATEGORIES, ROLLS } from './data/rolls';
import { translations } from './i18n/translations';
import Header from './components/Header';
import BurgerDrawer from './components/BurgerDrawer';
import RollCard from './components/RollCard';
import GuideModal from './components/GuideModal';

const STORAGE_LANG_KEY = 'sushiguide_lang';
const EASING = [0.22, 1, 0.36, 1];

export default function App() {
  const [lang, setLang] = useState(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_LANG_KEY);
      return saved === 'ua' || saved === 'eng' ? saved : 'eng';
    } catch {
      return 'eng';
    }
  });

  const [activeCategory, setActiveCategory] = useState(CATEGORIES[0].id);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [selectedRoll, setSelectedRoll] = useState(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_LANG_KEY, lang);
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, [lang]);

  const t = translations[lang];

  const currentCategory = useMemo(
    () => CATEGORIES.find((c) => c.id === activeCategory) || CATEGORIES[0],
    [activeCategory]
  );

  const visibleRolls = useMemo(
    () => ROLLS.filter((roll) => roll.category === activeCategory),
    [activeCategory]
  );

  return (
    <div className="min-h-screen bg-[#0E0E10] text-[#EAEAE6]">
      <Header
        lang={lang}
        onLangChange={setLang}
        isDrawerOpen={isDrawerOpen}
        onToggleDrawer={() => setIsDrawerOpen((prev) => !prev)}
        t={t}
      />

      <BurgerDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        categories={CATEGORIES}
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
        lang={lang}
        t={t}
      />

      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
        <AnimatePresence mode="wait">
          <motion.section
            key={activeCategory}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: EASING }}
          >
            {/* Category Header */}
            <div className="mb-8 flex flex-col justify-between gap-4 border-b border-white/[0.08] pb-6 sm:flex-row sm:items-end">
              <div>
                <p className="mb-1.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#C86D51]">
                  {t.categoriesLabel}
                </p>
                <h1 className="font-editorial text-4xl tracking-tight text-[#EAEAE6] sm:text-5xl">
                  {currentCategory.name[lang]}
                </h1>
                <p className="mt-2 max-w-xl text-sm text-[#9A9AA0] sm:text-[15px]">
                  {currentCategory.subtitle[lang]}
                </p>
              </div>

              <div className="text-xs uppercase tracking-[0.16em] text-[#9A9AA0]">
                <span className="tabular-nums text-[#EAEAE6]">
                  {visibleRolls.length}
                </span>{' '}
                {t.itemsCount}
              </div>
            </div>

            {/* Rolls Grid */}
            {visibleRolls.length > 0 ? (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {visibleRolls.map((roll) => (
                  <RollCard
                    key={roll.id}
                    roll={roll}
                    lang={lang}
                    t={t}
                    onOpenGuide={setSelectedRoll}
                  />
                ))}
              </div>
            ) : (
              <div className="rounded-lg border border-white/[0.08] bg-[#161619] p-12 text-center text-sm text-[#9A9AA0]">
                {t.emptyState}
              </div>
            )}
          </motion.section>
        </AnimatePresence>
      </main>

      <footer className="mt-12 border-t border-white/[0.08] py-8">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 text-xs text-[#9A9AA0] sm:px-6 lg:px-8">
          <span className="font-editorial text-base text-[#EAEAE6]">
            {t.brand}
          </span>
          <span>{t.footerNote}</span>
        </div>
      </footer>

      <GuideModal
        roll={selectedRoll}
        lang={lang}
        t={t}
        onClose={() => setSelectedRoll(null)}
      />
    </div>
  );
}
