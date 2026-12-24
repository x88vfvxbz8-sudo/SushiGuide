import { Minus, Plus } from 'lucide-react';

const MIN_PORTIONS = 1;
const MAX_PORTIONS = 20;
const MIN_GRAMS = 50;
const MAX_GRAMS = 10000;
const GRAM_PRESETS = [200, 500, 1000];

export function formatScaledAmount(baseAmount, basePortions, selectedPortions, unit) {
  const safeBase = Number.isFinite(baseAmount) ? baseAmount : 0;
  const safeBasePortions = Number.isFinite(basePortions) && basePortions > 0 ? basePortions : 1;
  const safeSelected =
    Number.isFinite(selectedPortions) && selectedPortions > 0
      ? selectedPortions
      : safeBasePortions;

  const raw = safeBase * (safeSelected / safeBasePortions);
  const normalizedUnit = String(unit || '').trim().toLowerCase();
  const isWeightOrVolume =
    normalizedUnit === 'g' ||
    normalizedUnit === 'ml' ||
    normalizedUnit === 'г' ||
    normalizedUnit === 'мл';

  if (isWeightOrVolume) {
    if (raw > 50) {
      return String(Math.round(raw / 5) * 5);
    }
    return String(Math.round(raw));
  }

  const rounded = Math.round(raw * 10) / 10;
  return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(1).replace(/\.0$/, '');
}

export default function PortionCalculator({ portions, onChange, t, mode = 'rolls' }) {
  if (mode === 'grams') {
    const safeGrams =
      Number.isFinite(portions) && portions > 0
        ? Math.min(MAX_GRAMS, Math.max(MIN_GRAMS, Math.round(portions)))
        : 1000;

    const handleInputChange = (event) => {
      const value = event.target.value;
      if (value === '') {
        onChange(MIN_GRAMS);
        return;
      }
      const parsed = Number(value);
      if (Number.isFinite(parsed) && parsed > 0) {
        onChange(Math.min(MAX_GRAMS, Math.round(parsed)));
      }
    };

    const handleBlur = () => {
      if (!Number.isFinite(portions) || portions < MIN_GRAMS) {
        onChange(MIN_GRAMS);
      }
    };

    return (
      <div className="flex flex-col gap-3 rounded-lg border border-white/[0.08] bg-[#0E0E10] px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#9A9AA0]">
            {t.cookedRiceLabel}
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-1.5">
            {GRAM_PRESETS.map((preset) => {
              const isActive = safeGrams === preset;
              return (
                <button
                  key={preset}
                  type="button"
                  onClick={() => onChange(preset)}
                  className={`rounded-md border px-2.5 py-1 text-xs font-medium tabular-nums transition-colors ${
                    isActive
                      ? 'border-[#C86D51] bg-[#C86D51] text-[#0E0E10]'
                      : 'border-white/[0.08] bg-[#161619] text-[#9A9AA0] hover:border-white/25 hover:text-[#EAEAE6]'
                  }`}
                >
                  {preset} {t.gramsUnit}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onChange(Math.max(MIN_GRAMS, safeGrams - 50))}
            disabled={safeGrams <= MIN_GRAMS}
            aria-label={t.decreasePortions}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-white/[0.08] bg-[#161619] text-[#EAEAE6] transition-colors hover:border-white/25 hover:text-[#C86D51] disabled:cursor-not-allowed disabled:opacity-35"
          >
            <Minus className="h-4 w-4" />
          </button>

          <div className="relative flex items-center">
            <input
              type="number"
              inputMode="numeric"
              min={MIN_GRAMS}
              max={MAX_GRAMS}
              step={50}
              value={safeGrams}
              onChange={handleInputChange}
              onBlur={handleBlur}
              aria-label={t.cookedRiceLabel}
              className="h-9 w-24 rounded-md border border-white/[0.12] bg-[#161619] px-2 pr-7 text-right text-sm font-medium tabular-nums text-[#EAEAE6] transition-colors focus:border-[#C86D51] focus:outline-none"
            />
            <span className="pointer-events-none absolute right-2.5 text-xs text-[#9A9AA0]">
              {t.gramsUnit}
            </span>
          </div>

          <button
            type="button"
            onClick={() => onChange(Math.min(MAX_GRAMS, safeGrams + 50))}
            disabled={safeGrams >= MAX_GRAMS}
            aria-label={t.increasePortions}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-white/[0.08] bg-[#161619] text-[#EAEAE6] transition-colors hover:border-white/25 hover:text-[#C86D51] disabled:cursor-not-allowed disabled:opacity-35"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>
      </div>
    );
  }

  const safePortions = Number.isFinite(portions)
    ? Math.min(MAX_PORTIONS, Math.max(MIN_PORTIONS, portions))
    : MIN_PORTIONS;

  const handleDecrease = () => {
    onChange(Math.max(MIN_PORTIONS, safePortions - 1));
  };

  const handleIncrease = () => {
    onChange(Math.min(MAX_PORTIONS, safePortions + 1));
  };

  const unitLabel = safePortions === 1 ? t.rollUnit : t.rollsUnit;

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-white/[0.08] bg-[#0E0E10] px-4 py-3">
      <div>
        <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#9A9AA0]">
          {t.portions}
        </p>
        <p className="mt-0.5 text-sm text-[#EAEAE6]">
          <span className="font-medium tabular-nums">{safePortions}</span> {unitLabel}
        </p>
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={handleDecrease}
          disabled={safePortions <= MIN_PORTIONS}
          aria-label={t.decreasePortions}
          className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/[0.08] bg-[#161619] text-[#EAEAE6] transition-colors hover:border-white/25 hover:text-[#C86D51] disabled:cursor-not-allowed disabled:opacity-35"
        >
          <Minus className="h-4 w-4" />
        </button>

        <span className="min-w-[2.5rem] text-center text-base font-medium tabular-nums text-[#EAEAE6]">
          {safePortions}
        </span>

        <button
          type="button"
          onClick={handleIncrease}
          disabled={safePortions >= MAX_PORTIONS}
          aria-label={t.increasePortions}
          className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/[0.08] bg-[#161619] text-[#EAEAE6] transition-colors hover:border-white/25 hover:text-[#C86D51] disabled:cursor-not-allowed disabled:opacity-35"
        >
          <Plus className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
