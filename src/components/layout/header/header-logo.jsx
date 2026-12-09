
import Image from "next/image";
import Link from "next/link";

export function HeaderLogo({ locale }) {
  return (
    <Link
      href={`/${locale}`}
      aria-label="JARY Home"
      className="flex shrink-0 items-center w-[120px] lg:w-[140px]"
    >
      <Image
        src="/assets/images/jary-logo.png"
        alt="JARY Logo"
        width={140}
        height={55}
        priority
        className="block h-auto w-[120px] object-contain lg:w-[140px]"
      />
    </Link>
  );
}
