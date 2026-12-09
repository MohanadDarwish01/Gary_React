
export function RangeField({
  label,
  minId,
  maxId,
  minValue = "",
  maxValue = "",
  onMinChange,
  onMaxChange,
  minLabel = "From",
  maxLabel = "To",
  min = 0,
  step = 1,
  suffix = "",
}) {
  return (
    <fieldset className="min-w-0">
      <legend className="mb-3 text-sm font-bold text-[#071F1D]">
        {label}
      </legend>

      <div className="grid grid-cols-2 gap-3">
        {[
          {
            id: minId,
            label: minLabel,
            value: minValue,
            onChange: onMinChange,
          },
          {
            id: maxId,
            label: maxLabel,
            value: maxValue,
            onChange: onMaxChange,
          },
        ].map((field) => (
          <div key={field.id} className="min-w-0">
            <label
              htmlFor={field.id}
              className="mb-2 block text-xs text-[#929AAB]"
            >
              {field.label}
            </label>

            <div className="relative">
              <input
                id={field.id}
                type="number"
                min={min}
                step={step}
                value={field.value}
                onChange={(event) =>
                  field.onChange(event.target.value)
                }
                className="h-11 w-full min-w-0 rounded-xl border border-[#E5E9EC] bg-[#FAFCFC] px-3 text-sm text-[#071F1D] outline-none focus:border-[#20AAA6]"
              />
            </div>
          </div>
        ))}
      </div>

      {suffix && (
        <p className="mt-2 text-xs text-[#929AAB]">{suffix}</p>
      )}
    </fieldset>
  );
}
