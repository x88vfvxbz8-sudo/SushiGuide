import { useState } from 'react';
import { Clock, ChefHat, ChevronRight } from 'lucide-react';

export default function RollCard({ roll, lang, t, onOpenGuide }) {
  const [imgError, setImgError] = useState(false);

  return (
    <article className="group flex flex-col overflow-hidden rounded-lg border border-white/[0.08] bg-[#161619] transition-colors hover:border-white/15">
      {/* Image */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#1D1D21]">
        {!imgError ? (
          <img
            src={roll.image}
            alt={roll.name[lang]}
            loading="lazy"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-[#1D1D21] text-sm text-[#9A9AA0]">
            <span className="font-editorial text-xl tracking-wide text-[#9A9AA0]/70">
              {roll.name[lang]}
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-5">
        <div className="mb-2 flex items-center gap-4 text-[11px] uppercase tracking-[0.12em] text-[#9A9AA0]">
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-[#C86D51]" />
            {roll.prepTime} {t.min}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <ChefHat className="h-3.5 w-3.5 text-[#9A9AA0]" />
            {t.difficulties[roll.difficulty]}
          </span>
        </div>

        <h3 className="text-lg font-medium tracking-tight text-[#EAEAE6]">
          {roll.name[lang]}
        </h3>

        <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-[#9A9AA0]">
          {roll.description[lang]}
        </p>

        <div className="mt-5 pt-4 border-t border-white/[0.08]">
          <button
            type="button"
            onClick={() => onOpenGuide(roll)}
            className="inline-flex w-full items-center justify-between rounded-md border border-[#C86D51]/50 bg-[#C86D51]/10 px-4 py-2.5 text-sm font-medium text-[#EAEAE6] transition-colors hover:border-[#C86D51] hover:bg-[#C86D51] hover:text-[#0E0E10]"
          >
            <span>{t.guideButton}</span>
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </article>
  );
}
