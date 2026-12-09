
"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
} from "react";

export function Dropdown({
  trigger,
  children,
  align = "end",
  width = "w-60",
  className = "",
  menuClassName = "",
  disabled = false,
}) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);
  const triggerRef = useRef(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;

    function handleOutsideClick(event) {
      if (!containerRef.current?.contains(event.target)) {
        setOpen(false);
      }
    }

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    }

    document.addEventListener("pointerdown", handleOutsideClick);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener(
        "pointerdown",
        handleOutsideClick
      );
      document.removeEventListener(
        "keydown",
        handleKeyDown
      );
    };
  }, [open]);

  const close = () => setOpen(false);

  const toggle = () => {
    if (!disabled) setOpen((previous) => !previous);
  };

  return (
    <div
      ref={containerRef}
      className={`relative inline-block ${className}`}
    >
      <div ref={triggerRef}>
        {trigger({
          open,
          toggle,
          close,
          menuId,
        })}
      </div>

      {open && (
        <div
          id={menuId}
          className={`
            absolute top-full z-[60] mt-2
            max-w-[calc(100vw-2rem)]
            rounded-2xl border border-gray-100
            bg-white p-2 text-[#071F1D]
            shadow-[0_10px_35px_rgba(0,0,0,0.12)]
            ${width}
            ${align === "start" ? "start-0" : "end-0"}
            ${menuClassName}
          `}
        >
          {typeof children === "function"
            ? children({ close })
            : children}
        </div>
      )}
    </div>
  );
}
