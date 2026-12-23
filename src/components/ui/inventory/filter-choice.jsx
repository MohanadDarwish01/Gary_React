
export function FilterChoice({
  label,
  options = [],
  value = "",
  onChange,
  multiple = false,
  className = "",
}) {
  const selectedValues = multiple
    ? Array.isArray(value) ? value : []
    : [];

  function select(optionValue) {
    if (!multiple) {
      onChange(optionValue === value ? "" : optionValue);
      return;
    }

    const next = selectedValues.includes(optionValue)
      ? selectedValues.filter((v) => v !== optionValue)
      : [...selectedValues, optionValue];

    onChange(next);
  }

  return (
    <fieldset className={`min-w-0 ${className}`}>
      <legend className="mb-3 text-sm font-bold text-[#929AAB]">
        {label}
      </legend>

      <div className="flex flex-wrap gap-2">
        {options.map((option) => {
          const selected = multiple
            ? selectedValues.includes(option.value)
            : value === option.value;

          return (
            <button
              key={option.value}
              type="button"
              aria-pressed={selected}
              onClick={() => select(option.value)}
              className={`min-h-10 rounded-full px-4 py-2 text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#20AAA6] ${
                selected
                  ? "bg-[#20AAA6] text-white"
                  : "bg-[#D8F7F4] text-[#20AAA6] hover:bg-[#B9EEE9]"
              }`}
            >
              {option.label}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
