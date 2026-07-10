import { ReactNode } from "react";

import Container from "./Container";

type SectionProps = {
  id?: string;
  children: ReactNode;
  className?: string;
  containerClassName?: string;
  noPadding?: boolean;
};

export default function Section({
  id,
  children,
  className = "",
  containerClassName = "",
  noPadding = false,
}: SectionProps) {
  return (
    <section
      id={id}
      className={`
        ${noPadding ? "" : "py-16 sm:py-20 lg:py-28 xl:py-32"}
        ${className}
      `}
    >
      <Container className={containerClassName}>
        {children}
      </Container>
    </section>
  );
}