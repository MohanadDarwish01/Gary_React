import Image from "next/image";
import Link from "next/link";

export function HeaderLogo({ locale = "ar" }) {
  return (
    <Link href={`/${locale}`} aria-label="JARY Home">
      <Image
        src="/assets/images/jary-logo.png"
        alt="JARY"
        width={150}
        height={60}
        className="h-auto w-[130px] object-contain sm:w-[150px]"
      />
    </Link>
  );
}