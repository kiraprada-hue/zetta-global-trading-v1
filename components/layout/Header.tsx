"use client";

import Logo from "./Logo";
import Navigation from "./Navigation";
import MobileMenu from "./MobileMenu";

import useActiveSection from "@/components/hooks/useActiveSection";

export default function Header() {
  const { isScrolled } = useActiveSection();

  return (
    <header
      className={`
        fixed
        top-0
        left-0
        right-0
        z-50
        transition-all
        duration-500
        ${
          isScrolled
            ? "border-b border-[#D4AF37]/15 bg-[rgba(15,18,22,0.82)] backdrop-blur-2xl shadow-[0_10px_40px_rgba(0,0,0,0.35)]"
            : "border-transparent bg-transparent"
        }
      `}
    >
      <div
        className="
          mx-auto
          flex
          max-w-[1440px]
          items-center
          px-6
          md:px-8
          lg:px-10
          xl:px-12
        "
      >
        {/* Logo */}

        <div
          className={`
            flex-shrink-0
            transition-all
            duration-500
            ${
              isScrolled
                ? "scale-90 py-4"
                : "scale-100 py-6"
            }
          `}
        >
          <Logo />
        </div>

        {/* Navigation */}

        <div className="ml-16 flex flex-1 justify-center">
          <Navigation />
        </div>

        {/* Right Side */}

        <div className="ml-10 flex flex-shrink-0 items-center">

          <div className="hidden xl:flex flex-col gap-1">

            <a
              href="https://wa.me/37124895504"
              target="_blank"
              rel="noopener noreferrer"
              className="
                text-xs
                uppercase
                tracking-[0.18em]
                text-white/70
                transition-all
                duration-300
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
                text-xs
                uppercase
                tracking-[0.18em]
                text-white/70
                transition-all
                duration-300
                hover:text-[#D4AF37]
              "
            >
              Telegram
            </a>

          </div>

          <MobileMenu />

        </div>
      </div>
    </header>
  );
}