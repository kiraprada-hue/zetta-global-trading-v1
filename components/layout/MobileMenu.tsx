"use client";

import { useEffect, useState } from "react";
import useActiveSection from "@/components/hooks/useActiveSection";

const navigation = [
  { name: "Home", href: "#home", id: "home" },
  { name: "Company", href: "#company", id: "company" },
  { name: "Products", href: "#products", id: "products" },
  { name: "Services", href: "#services", id: "services" },
  { name: "Markets", href: "#markets", id: "markets" },
  { name: "Insights", href: "#insights", id: "insights" },
  { name: "Contact", href: "#contact", id: "contact" },
];

export default function MobileMenu() {
  const [open, setOpen] = useState(false);

  const { activeSection } = useActiveSection();

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const closeMenu = () => setOpen(false);

  return (
    <>
      <button
        type="button"
        aria-label="Open menu"
        onClick={() => setOpen(!open)}
        className="
          xl:hidden
          flex
          h-10
          w-10
          sm:h-11
          sm:w-11
          items-center
          justify-center
          rounded-xl
          border
          border-white/10
          bg-white/5
          text-white
          transition-all
          duration-300
          hover:border-[#D4AF37]
          hover:text-[#D4AF37]
          active:scale-95
        "
      >
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        >
          {open ? (
            <>
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </>
          ) : (
            <>
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </>
          )}
        </svg>
      </button>

      <div
        className={`
          fixed
          inset-0
          z-[100]
          transition-all
          duration-300
          ${
            open
              ? "pointer-events-auto opacity-100"
              : "pointer-events-none opacity-0"
          }
        `}
      >
        <div
          className="absolute inset-0 bg-black/75 backdrop-blur-lg"
          onClick={closeMenu}
        />

        <div
          className={`
            absolute
            right-0
            top-0
            flex
            h-full
            w-full
            max-w-[340px]
            flex-col
            border-l
            border-white/10
            bg-[#121417]
            px-8
            py-10
            transition-transform
            duration-300
            ${
              open
                ? "translate-x-0"
                : "translate-x-full"
            }
          `}
        >
          <div className="mb-10 text-2xl font-semibold text-white">
            Menu
          </div>

          <nav className="flex flex-col gap-6">
            {navigation.map((item) => {
              const active = activeSection === item.id;

              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={closeMenu}
                  className={`
                    text-base
                    sm:text-lg
                    uppercase
                    tracking-[0.18em]
                    transition-all
                    duration-300
                    ${
                      active
                        ? "text-[#D4AF37]"
                        : "text-white/70 hover:text-white"
                    }
                  `}
                >
                  {item.name}
                </a>
              );
            })}
          </nav>

          <div className="mt-auto space-y-5 pt-10">
            <a
              href="https://wa.me/37124895504"
              target="_blank"
              rel="noopener noreferrer"
              className="block text-white/80 transition hover:text-[#D4AF37]"
            >
              WhatsApp
            </a>

            <a
              href="https://t.me/"
              target="_blank"
              rel="noopener noreferrer"
              className="block text-white/80 transition hover:text-[#D4AF37]"
            >
              Telegram
            </a>
          </div>
        </div>
      </div>
    </>
  );
}