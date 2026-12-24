import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronRight, Droplets, Flame, X } from 'lucide-react';

const EASING = [0.22, 1, 0.36, 1];

export default function BurgerDrawer({
  isOpen,
  onClose,
  categories,
  activeCategory,
  onSelectCategory,
  onOpenRiceDressing,
  onOpenRiceCooking,
  lang,
  t,
}) {
  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-40" role="dialog" aria-modal="true">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: EASING }}
            onClick={onClose}
            className="fixed inset-0 bg-black/65"
          />

          {/* Drawer panel */}
          <motion.aside
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ duration: 0.26, ease: EASING }}
            className="fixed top-0 left-0 flex h-full w-72 max-w-[85vw] flex-col border-r border-white/[0.08] bg-[#161619]"
          >
            <div className="flex h-16 items-center justify-between border-b border-white/[0.08] px-5">
              <span className="font-editorial text-2xl tracking-tight text-[#EAEAE6]">
                {t.brand}
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label={t.closeMenu}
                className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-white/[0.08] text-[#9A9AA0] transition-colors hover:border-white/20 hover:text-[#EAEAE6]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-3 py-6">
              <p className="mb-3 px-3 text-[11px] font-medium uppercase tracking-[0.18em] text-[#9A9AA0]">
                {t.categoriesLabel}
              </p>

              <nav className="flex flex-col gap-1">
                {categories.map((category, index) => {
                  const isActive = category.id === activeCategory;
                  return (
                    <button
                      key={category.id}
                      type="button"
                      onClick={() => {
                        onSelectCategory(category.id);
                        onClose();
                      }}
                      className={`group flex w-full items-center justify-between rounded-md border px-3 py-3 text-left transition-colors ${
                        isActive
                          ? 'border-[#C86D51]/40 bg-[#C86D51]/10 text-[#EAEAE6]'
                          : 'border-transparent text-[#9A9AA0] hover:border-white/[0.08] hover:bg-white/[0.03] hover:text-[#EAEAE6]'
                      }`}
                    >
                      <div className="flex items-baseline gap-3">
                        <span
                          className={`text-[11px] tabular-nums ${
                            isActive ? 'text-[#C86D51]' : 'text-[#9A9AA0]/60'
                          }`}
                        >
                          0{index + 1}
                        </span>
                        <span className="text-sm font-medium">
                          {category.name[lang]}
                        </span>
                      </div>
                      <ChevronRight
                        className={`h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 ${
                          isActive ? 'text-[#C86D51]' : 'text-[#9A9AA0]/50'
                        }`}
                      />
                    </button>
                  );
                })}
              </nav>

              {/* Essentials section */}
              <div className="mt-8 border-t border-white/[0.08] pt-6">
                <p className="mb-3 px-3 text-[11px] font-medium uppercase tracking-[0.18em] text-[#9A9AA0]">
                  {t.essentialsLabel}
                </p>

                <div className="flex flex-col gap-1">
                  <button
                    type="button"
                    onClick={() => {
                      onOpenRiceCooking();
                      onClose();
                    }}
                    className="group flex w-full items-center justify-between rounded-md border border-transparent px-3 py-3 text-left text-[#9A9AA0] transition-colors hover:border-white/[0.08] hover:bg-white/[0.03] hover:text-[#EAEAE6]"
                  >
                    <div className="flex items-center gap-3">
                      <Flame className="h-4 w-4 text-[#C86D51]" />
                      <span className="text-sm font-medium">
                        {t.cookRiceMenu}
                      </span>
                    </div>
                    <ChevronRight className="h-4 w-4 text-[#9A9AA0]/50 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      onOpenRiceDressing();
                      onClose();
                    }}
                    className="group flex w-full items-center justify-between rounded-md border border-transparent px-3 py-3 text-left text-[#9A9AA0] transition-colors hover:border-white/[0.08] hover:bg-white/[0.03] hover:text-[#EAEAE6]"
                  >
                    <div className="flex items-center gap-3">
                      <Droplets className="h-4 w-4 text-[#C86D51]" />
                      <span className="text-sm font-medium">
                        {t.riceDressingMenu}
                      </span>
                    </div>
                    <ChevronRight className="h-4 w-4 text-[#9A9AA0]/50 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </button>
                </div>
              </div>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
