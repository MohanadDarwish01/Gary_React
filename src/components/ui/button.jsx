
"use client";

import Link from "next/link";
import { LoaderCircle } from "lucide-react";

const variants = {
  primary:
    "bg-[#20AAA6] text-white hover:bg-[#168F8B]",
  secondary:
    "bg-[#071F1D] text-white hover:bg-[#183D39]",
  outline:
    "border border-[#20AAA6] bg-transparent text-[#20AAA6] hover:bg-[#E7F7F6]",
  ghost:
    "bg-transparent text-[#071F1D] hover:bg-gray-100",
  danger:
    "bg-red-600 text-white hover:bg-red-700",
};

const sizes = {
  sm: "min-h-9 px-3 text-xs",
  md: "min-h-11 px-5 text-sm",
  lg: "min-h-12 px-6 text-base",
  icon: "size-11 p-0",
};

export function Button({
  children,
  variant = "primary",
  size = "md",
  href,
  loading = false,
  disabled = false,
  startIcon: StartIcon,
  endIcon: EndIcon,
  fullWidth = false,
  className = "",
  type = "button",
  ...props
}) {
  const isDisabled = disabled || loading;

  const classes = [
    "inline-flex shrink-0 items-center justify-center gap-2",
    "rounded-xl font-bold",
    "transition-all duration-200",
    "focus-visible:outline-2 focus-visible:outline-offset-2",
    "focus-visible:outline-[#20AAA6]",
    "disabled:cursor-not-allowed disabled:opacity-50",
    variants[variant] ?? variants.primary,
    sizes[size] ?? sizes.md,
    fullWidth ? "w-full" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const content = (
    <>
      {loading ? (
        <LoaderCircle
          size={18}
          className="animate-spin"
          aria-hidden="true"
        />
      ) : StartIcon ? (
        <StartIcon size={18} aria-hidden="true" />
      ) : null}

      {children}

      {EndIcon && !loading && (
        <EndIcon size={18} aria-hidden="true" />
      )}
    </>
  );

  if (href) {
    const { onClick, ...linkProps } = props;

    return (
      <Link
        {...linkProps}
        href={isDisabled ? "#" : href}
        className={`${classes} ${
          isDisabled ? "pointer-events-none opacity-50" : ""
        }`}
        aria-disabled={isDisabled || undefined}
        tabIndex={isDisabled ? -1 : undefined}
        onClick={(event) => {
          if (isDisabled) {
            event.preventDefault();
            return;
          }
          onClick?.(event);
        }}
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      {...props}
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      className={classes}
    >
      {content}
    </button>
  );
}
