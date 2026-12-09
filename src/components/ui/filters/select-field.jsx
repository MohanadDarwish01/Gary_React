
"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";

export function SelectField({
  id,
  label,
  value = "",
  options = [],
  onChange,
  placeholder = "All",
  disabled = false,
  locale = "ar",
}) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);
  const buttonRef = useRef(null);
  const listRef = useRef(null);
  const generatedId = useId();

  const listId = `${generatedId}-options`;
  const isArabic = locale === "ar";

  const selectedOption = options.find(
    (option) => String(option.value) === String(value)
  );

  useEffect(() => {
    if (!open) return;

    function handleOutsideClick(event) {
      if (!containerRef.current?.contains(event.target)) {
        setOpen(false);
      }
    }

    function handleEscape(event) {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    }

    document.addEventListener("pointerdown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("pointerdown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [open]);

  const items = [
    { value: "", label: placeholder },
    ...options,
  ];

  function selectOption(option) {
    onChange?.(option.value);
    setOpen(false);
    buttonRef.current?.focus();
  }

  function handleKeyDown(event) {
    if (disabled) return;

    if (event.key === "Escape") {
      setOpen(false);
      return;
    }

    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();

      if (!open) {
        setOpen(true);
        return;
      }

      const currentIndex = items.findIndex(
        (item) => String(item.value) === String(value)
      );

      const direction = event.key === "ArrowDown" ? 1 : -1;

      const nextIndex = Math.max(
        0,
        Math.min(items.length - 1, currentIndex + direction)
      );

      onChange?.(items[nextIndex].value);
    }
  }

  return (
    <div
      ref={containerRef}
      dir={isArabic ? "rtl" : "ltr"}
      className="relative w-full min-w-0"
    >
      {/* Label */}
      {label && (
        <label
          id={`${id}-label`}
          className="mb-2 block text-sm font-bold text-[#071F1D]"
        >
          {label}
        </label>
      )}

      {/* Select trigger */}
      <button
        ref={buttonRef}
        type="button"
        disabled={disabled}
        onClick={() => setOpen((previous) => !previous)}
        onKeyDown={handleKeyDown}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-labelledby={label ? `${id}-label` : undefined}
        className={`flex h-12 w-full items-center justify-between gap-3 rounded-xl border px-4 text-sm outline-none transition-all duration-200 ${
          open
            ? "border-[#20AAA6] bg-white ring-2 ring-[#20AAA6]/15"
            : "border-[#E2EEEE] bg-[#EFFBFA] hover:border-[#20AAA6]/50"
        } disabled:cursor-not-allowed disabled:opacity-50`}
      >
        <span
          className={`min-w-0 truncate ${
            selectedOption
              ? "font-semibold text-[#071F1D]"
              : "text-[#8395A0]"
          }`}
        >
          {selectedOption?.label ?? placeholder}
        </span>

        <ChevronDown
          size={17}
          className={`shrink-0 text-[#20AAA6] transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {/* Dropdown list */}
      {open && !disabled && (
        <div
          ref={listRef}
          id={listId}
          role="listbox"
          aria-labelledby={label ? `${id}-label` : undefined}
          className="absolute inset-x-0 top-full z-[80] mt-2 max-h-60 overflow-y-auto rounded-2xl border border-[#E3EEEE] bg-white p-1.5 shadow-[0_12px_35px_rgba(0,0,0,0.12)]"
        >
          {items.map((option) => {
            const selected =
              String(value) === String(option.value);

            return (
              <button
                key={option.value}
                type="button"
                role="option"
                aria-selected={selected}
                onClick={() => selectOption(option)}
                className={`flex min-h-10 w-full items-center justify-between gap-3 rounded-xl px-3 py-2 text-start text-sm transition-colors ${
                  selected
                    ? "bg-[#20AAA6] font-semibold text-white"
                    : "text-[#667085] hover:bg-[#E7F8F6] hover:text-[#159B96]"
                }`}
              >
                <span>{option.label}</span>

                {selected && (
                  <Check size={16} className="shrink-0" />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
