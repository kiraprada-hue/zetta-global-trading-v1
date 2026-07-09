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
        className="h-16 w-auto object-contain"
      />
    </Link>
  );
}