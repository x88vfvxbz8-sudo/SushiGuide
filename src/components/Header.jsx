import { Menu, X } from 'lucide-react';

export default function Header({
  lang,
  onLangChange,
  isDrawerOpen,
  onToggleDrawer,
  t,
}) {
  return (
    <header className="sticky top-0 z-30 border-b border-white/[0.08] bg-[#0E0E10]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Top-left: Burger toggle + ENG | UA switcher */}
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={onToggleDrawer}
            aria-label={isDrawerOpen ? t.closeMenu : t.openMenu}
            aria-expanded={isDrawerOpen}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-white/[0.08] bg-[#161619] text-[#EAEAE6] transition-colors hover:border-white/20 hover:text-[#C86D51] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C86D51]"
          >
            {isDrawerOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>

          <div
            role="group"
            aria-label="Language switcher"
            className="inline-flex shrink-0 items-center rounded-md border border-white/[0.08] bg-[#161619] p-0.5 text-xs font-medium tracking-wide"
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

        {/* Brand logo + SushiGuide wordmark */}
        <div className="flex shrink-0 items-center gap-2.5">
          <img
            src={`${import.meta.env.BASE_URL}logo.png`}
            alt=""
            className="h-9 w-9 shrink-0 object-contain sm:h-10 sm:w-10"
          />
          <span className="font-editorial text-2xl leading-none tracking-tight text-[#EAEAE6] sm:text-[26px]">
            {t.brand}
          </span>
        </div>
      </div>
    </header>
  );
}
