import { ReactNode } from "react";

type CardProps = {
  children: ReactNode;
  className?: string;
};

export default function Card({
  children,
  className = "",
}: CardProps) {
  return (
    <div
      className={`
        rounded-3xl
        border
        border-white/10
        bg-white/3
        p-8
        backdrop-blur-sm
        transition-all
        duration-300
        hover:border-[#D4AF37]/40
        hover:bg-white/5
        ${className}
      `}
    >
      {children}
    </div>
  );
}