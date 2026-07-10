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
      {/* Menu Button */}

      <button
        type="button"
        aria-label="Open menu"
        onClick={() => setOpen(true)}
        className="
          xl:hidden
          flex
          h-10
          w-10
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
          <line x1="3" y1="6" x2="21" y2="6" />
          <line x1="3" y1="12" x2="21" y2="12" />
          <line x1="3" y1="18" x2="21" y2="18" />
        </svg>
      </button>

      {/* Overlay */}

      <div
        className={`
          fixed
          inset-0
          z-[9999]
          transition-all
          duration-300
          ${
            open
              ? "pointer-events-auto opacity-100"
              : "pointer-events-none opacity-0"
          }
        `}
      >
        {/* Background */}

        <div
          className="
            absolute
            inset-0
            bg-black/80
            backdrop-blur-md
          "
          onClick={closeMenu}
        />

        {/* Panel */}

        <aside
          className={`
            absolute
            right-0
            top-0
            flex
            h-full
            w-full
            max-w-[340px]
            flex-col
            bg-[#111418]
            border-l
            border-[#D4AF37]/20
            shadow-[-20px_0_60px_rgba(0,0,0,0.45)]
            transition-transform
            duration-300
            ${
              open
                ? "translate-x-0"
                : "translate-x-full"
            }
          `}
        >
          {/* Header */}

          <div
            className="
              flex
              items-center
              justify-between
              border-b
              border-white/10
              px-8
              py-7
            "
          >
            <h2 className="text-2xl font-semibold text-white">
              Menu
            </h2>

            <button
              type="button"
              aria-label="Close menu"
              onClick={closeMenu}
              className="
                flex
                h-11
                w-11
                items-center
                justify-center
                rounded-full
                border
                border-white/10
                text-white
                transition-all
                duration-300
                hover:border-[#D4AF37]
                hover:text-[#D4AF37]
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
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>

          {/* Navigation */}

          <nav className="flex flex-col gap-7 px-8 py-10">
            {navigation.map((item) => {
              const active = activeSection === item.id;

              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={closeMenu}
                  className={`
                    text-base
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

          {/* Footer */}

          <div className="mt-auto border-t border-white/10 px-8 py-8">

            <a
              href="https://wa.me/37124895504"
              target="_blank"
              rel="noopener noreferrer"
              className="
                block
                text-white/80
                transition
                hover:text-[#D4AF37]
              "
            >
              WhatsApp
            </a>

            <a
              href="https://t.me/"
              target="_blank"
              rel="noopener noreferrer"
              className="
                mt-5
                block
                text-white/80
                transition
                hover:text-[#D4AF37]
              "
            >
              Telegram
            </a>

          </div>

        </aside>

      </div>
    </>
  );
}