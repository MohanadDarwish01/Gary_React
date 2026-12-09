
import Link from "next/link";

export function Tabs({
  items = [],
  value,
  className = "",
  ariaLabel = "Tabs",
}) {
  return (
    <nav
      aria-label={ariaLabel}
      className={`flex flex-wrap items-center border-b border-[#E5E9EC] ${className}`}
    >
      {items.map((item) => {
        const active = value === item.value;

        return (
          <Link
            key={item.value}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={`relative inline-flex min-h-11 items-center justify-center gap-1 px-5 text-sm font-bold transition-colors ${
              active
                ? "text-[#20AAA6]"
                : "text-[#929AAB] hover:text-[#20AAA6]"
            }`}
          >
            {item.label}

            {item.count != null && (
              <span className="text-xs">({item.count})</span>
            )}

            {active && (
              <span className="absolute inset-x-0 bottom-0 h-[3px] rounded-full bg-[#20AAA6]" />
            )}
          </Link>
        );
      })}
    </nav>
  );
}
