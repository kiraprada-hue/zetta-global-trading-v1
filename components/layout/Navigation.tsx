"use client";

import useActiveSection from "@/components/hooks/useActiveSection";

const navigation = [
  {
    name: "Home",
    href: "#home",
    id: "home",
  },
  {
    name: "Company",
    href: "#company",
    id: "company",
  },
  {
    name: "Products",
    href: "#products",
    id: "products",
  },
  {
    name: "Services",
    href: "#services",
    id: "services",
  },
  {
    name: "Markets",
    href: "#markets",
    id: "markets",
  },
  {
    name: "Insights",
    href: "#insights",
    id: "insights",
  },
  {
    name: "Contact",
    href: "#contact",
    id: "contact",
  },
];

export default function Navigation() {
  const { activeSection } = useActiveSection();

  return (
    <nav className="hidden xl:flex items-center gap-6 2xl:gap-10">
      {navigation.map((item) => {
        const active = activeSection === item.id;

        return (
          <a
            key={item.id}
            href={item.href}
            className={`
              relative
              whitespace-nowrap
              text-[13px]
              2xl:text-sm
              uppercase
              tracking-[0.16em]
              2xl:tracking-[0.22em]
              transition-all
              duration-300
              after:absolute
              after:left-0
              after:-bottom-2
              after:h-[2px]
              after:bg-[#D4AF37]
              after:transition-all
              after:duration-300
              ${
                active
                  ? "text-[#D4AF37] after:w-full"
                  : "text-white/70 hover:text-white after:w-0 hover:after:w-full"
              }
            `}
          >
            {item.name}
          </a>
        );
      })}
    </nav>
  );
}