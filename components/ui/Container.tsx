import { ReactNode } from "react";

type ContainerProps = {
  children: ReactNode;
  className?: string;
};

export default function Container({
  children,
  className = "",
}: ContainerProps) {
  return (
    <div
      className={`
        mx-auto
        w-full
        max-w-[1440px]
        px-4
        sm:px-6
        md:px-8
        lg:px-10
        xl:px-12
        2xl:px-16
        ${className}
      `}
    >
      {children}
    </div>
  );
}