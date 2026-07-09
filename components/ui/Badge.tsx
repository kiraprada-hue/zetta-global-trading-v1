import { ReactNode } from "react";

type BadgeProps = {
  children: ReactNode;
  className?: string;
};

export default function Badge({
  children,
  className = "",
}: BadgeProps) {
  return (
    <span
      className={`
        inline-flex
        items-center
        rounded-full
        border
        border-[#D4AF37]/25
        bg-[#D4AF37]/10
        px-4
        py-1.5
        text-xs
        font-semibold
        uppercase
        tracking-[0.2em]
        text-[#D4AF37]
        ${className}
      `}
    >
      {children}
    </span>
  );
}