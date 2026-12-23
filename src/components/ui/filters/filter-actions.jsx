
import { RotateCcw, Search } from "lucide-react";

export function FilterActions({
  applyLabel = "Apply Filters",
  resetLabel = "Reset Filters",
  onReset,
  showApply = true,
  disabled = false,
}) {
  return (
    <div className="grid gap-3 pt-3">
      {showApply && (
        <button
          type="submit"
          disabled={disabled}
          className="flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#20AAA6] px-4 text-sm font-bold text-white transition hover:bg-[#168F8B] disabled:opacity-50"
        >
          <Search size={18} />
          {applyLabel}
        </button>
      )}

      <button
        type="button"
        onClick={onReset}
        disabled={disabled}
        className="flex min-h-11 items-center justify-center gap-2 rounded-xl border border-[#20AAA6] bg-white px-4 text-sm font-bold text-[#20AAA6] transition hover:bg-[#EAF9F7] disabled:opacity-50"
      >
        <RotateCcw size={16} />
        {resetLabel}
      </button>
    </div>
  );
}
