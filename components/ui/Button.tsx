import Link from "next/link";
import { ReactNode } from "react";

type ButtonProps = {
  children: ReactNode;
  href?: string;
  variant?: "primary" | "secondary";
  className?: string;
};

export default function Button({
  children,
  href,
  variant = "primary",
  className = "",
}: ButtonProps) {
  const baseClasses = `
    inline-flex
    items-center
    justify-center
    rounded-xl
    px-5
    py-3
    sm:px-6
    sm:py-3.5
    lg:px-7
    text-sm
    sm:text-base
    font-semibold
    whitespace-nowrap
    transition-all
    duration-300
    active:scale-95
  `;

  const variants = {
    primary:
      "bg-[#D4AF37] text-[#1A1D21] hover:opacity-90",

    secondary:
      "border border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#1A1D21]",
  };

  const classes = `${baseClasses} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type="button" className={classes}>
      {children}
    </button>
  );
}