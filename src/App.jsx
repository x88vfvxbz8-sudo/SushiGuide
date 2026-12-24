import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronRight, Droplets, Search, X } from 'lucide-react';
import { CATEGORIES, RICE_DRESSING, ROLLS } from './data/rolls';
import { translations } from './i18n/translations';
import Header from './components/Header';
import BurgerDrawer from './components/BurgerDrawer';
import RollCard from './components/RollCard';
import GuideModal from './components/GuideModal';

const STORAGE_LANG_KEY = 'sushiguide_lang';
const EASING = [0.22, 1, 0.36, 1];
const TAG_FILTERS = ['all', 'salmon', 'spicy', 'no-cheese', 'eel', 'shrimp', 'veg'];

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
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTag, setActiveTag] = useState('all');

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

  const visibleRolls = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return ROLLS.filter((roll) => {
      if (roll.category !== activeCategory) return false;
      if (activeTag !== 'all' && !(roll.tags || []).includes(activeTag)) {
        return false;
      }
      if (!query) return true;

      const matchName =
        roll.name.eng.toLowerCase().includes(query) ||
        roll.name.ua.toLowerCase().includes(query);
      const matchDesc =
        roll.description.eng.toLowerCase().includes(query) ||
        roll.description.ua.toLowerCase().includes(query);
      const matchIngredient = roll.ingredients.some(
        (ing) =>
          ing.name.eng.toLowerCase().includes(query) ||
          ing.name.ua.toLowerCase().includes(query)
      );

      return matchName || matchDesc || matchIngredient;
    });
  }, [activeCategory, activeTag, searchQuery]);

  const handleSelectCategory = (categoryId) => {
    setActiveCategory(categoryId);
    setActiveTag('all');
    setSearchQuery('');
  };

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
        onSelectCategory={handleSelectCategory}
        onOpenRiceDressing={() => setSelectedRoll(RICE_DRESSING)}
        lang={lang}
        t={t}
      />

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        <AnimatePresence mode="wait">
          <motion.section
            key={activeCategory}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: EASING }}
          >
            {/* Category Header */}
            <div className="mb-6 flex flex-col justify-between gap-4 border-b border-white/[0.08] pb-6 sm:flex-row sm:items-end">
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

              <div className="shrink-0 text-xs uppercase tracking-[0.16em] text-[#9A9AA0]">
                <span className="tabular-nums text-[#EAEAE6]">
                  {visibleRolls.length}
                </span>{' '}
                {t.itemsCount}
              </div>
            </div>

            {/* Compact Search & Filter Bar */}
            <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="relative w-full lg:max-w-xs">
                <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#9A9AA0]" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t.searchPlaceholder}
                  className="h-9 w-full rounded-md border border-white/[0.08] bg-[#161619] pr-9 pl-9 text-sm text-[#EAEAE6] placeholder-[#9A9AA0]/70 transition-colors focus:border-[#C86D51]/60 focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                    className="absolute top-1/2 right-2.5 -translate-y-1/2 text-[#9A9AA0] hover:text-[#EAEAE6]"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {TAG_FILTERS.map((tagKey) => {
                  const isActive = activeTag === tagKey;
                  return (
                    <button
                      key={tagKey}
                      type="button"
                      onClick={() => setActiveTag(tagKey)}
                      className={`rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                        isActive
                          ? 'border-[#C86D51] bg-[#C86D51] text-[#0E0E10]'
                          : 'border-white/[0.08] bg-[#161619] text-[#9A9AA0] hover:border-white/20 hover:text-[#EAEAE6]'
                      }`}
                    >
                      {t.tags[tagKey]}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Compact Rice Dressing Essential Strip */}
            <button
              type="button"
              onClick={() => setSelectedRoll(RICE_DRESSING)}
              className="group mb-8 flex w-full items-center justify-between gap-4 rounded-lg border border-white/[0.08] bg-[#161619] px-4 py-3.5 text-left transition-colors hover:border-[#C86D51]/45"
            >
              <div className="flex items-center gap-3.5">
                <div className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[#C86D51]/30 bg-[#C86D51]/10 text-[#C86D51]">
                  <Droplets className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#C86D51]">
                    {t.essentialsLabel}
                  </p>
                  <p className="text-sm font-medium text-[#EAEAE6]">
                    {RICE_DRESSING.name[lang]}
                  </p>
                </div>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1.5 text-xs font-medium uppercase tracking-[0.12em] text-[#9A9AA0] transition-colors group-hover:text-[#EAEAE6]">
                <span className="hidden sm:inline">{t.riceDressingCta}</span>
                <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </button>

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
              <div className="rounded-lg border border-white/[0.08] bg-[#161619] p-12 text-center">
                <p className="text-sm text-[#9A9AA0]">{t.emptyState}</p>
                <button
                  type="button"
                  onClick={() => {
                    setActiveTag('all');
                    setSearchQuery('');
                  }}
                  className="mt-4 inline-flex items-center rounded-md border border-[#C86D51]/50 bg-[#C86D51]/10 px-4 py-2 text-xs font-medium uppercase tracking-[0.12em] text-[#EAEAE6] transition-colors hover:bg-[#C86D51] hover:text-[#0E0E10]"
                >
                  {t.resetFilters}
                </button>
              </div>
            )}
          </motion.section>
        </AnimatePresence>
      </main>

      <GuideModal
        roll={selectedRoll}
        lang={lang}
        t={t}
        onClose={() => setSelectedRoll(null)}
      />
    </div>
  );
}
