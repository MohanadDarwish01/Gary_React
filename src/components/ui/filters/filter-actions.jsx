
import { RotateCcw, Search } from "lucide-react";

export function FilterActions({
  applyLabel = "Apply Filters",
  resetLabel = "Reset",
  onReset,
  disabled = false,
}) {
  return (
    <div className="grid gap-3 pt-3">
      <button
        type="submit"
        disabled={disabled}
        className="flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#20AAA6] px-4 text-sm font-bold text-white transition hover:bg-[#168F8B] disabled:opacity-50"
      >
        <Search size={18} aria-hidden="true" />
        {applyLabel}
      </button>

      <button
        type="button"
        onClick={onReset}
        className="flex min-h-11 items-center justify-center gap-2 rounded-xl border border-[#E5E9EC] bg-white px-4 text-sm font-bold text-[#667085] transition hover:border-[#20AAA6]"
      >
        <RotateCcw size={16} aria-hidden="true" />
        {resetLabel}
      </button>
    </div>
  );
}
