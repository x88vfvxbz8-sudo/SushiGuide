import { Minus, Plus } from 'lucide-react';

const MIN_PORTIONS = 1;
const MAX_PORTIONS = 20;

export function formatScaledAmount(baseAmount, basePortions, selectedPortions, unit) {
  const safeBase = Number.isFinite(baseAmount) ? baseAmount : 0;
  const safeBasePortions = Number.isFinite(basePortions) && basePortions > 0 ? basePortions : 1;
  const safeSelected = Number.isFinite(selectedPortions)
    ? Math.min(MAX_PORTIONS, Math.max(MIN_PORTIONS, selectedPortions))
    : 1;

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
  const safePortions = Number.isFinite(portions)
    ? Math.min(MAX_PORTIONS, Math.max(MIN_PORTIONS, portions))
    : MIN_PORTIONS;

  const handleDecrease = () => {
    onChange(Math.max(MIN_PORTIONS, safePortions - 1));
  };

  const handleIncrease = () => {
    onChange(Math.min(MAX_PORTIONS, safePortions + 1));
  };

  const unitLabel =
    mode === 'batch'
      ? safePortions === 1
        ? t.batchUnit
        : t.batchesUnit
      : safePortions === 1
        ? t.rollUnit
        : t.rollsUnit;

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
