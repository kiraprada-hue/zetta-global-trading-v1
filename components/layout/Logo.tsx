import Image from "next/image";
import Link from "next/link";

export default function Logo() {
  return (
    <Link
      href="/"
      aria-label="ZETTA GLOBAL TRADING"
      className="flex items-center"
    >
      <Image
        src="/images/logo/logo.png"
        alt="ZETTA GLOBAL TRADING"
        width={300}
        height={64}
        priority
        className="
          h-10
          w-auto
          object-contain
          sm:h-12
          md:h-14
          lg:h-16
          transition-all
          duration-300
        "
      />
    </Link>
  );
}