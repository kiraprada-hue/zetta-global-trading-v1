"use client";

import { useEffect, useState } from "react";

const SECTION_IDS = [
  "home",
  "company",
  "products",
  "services",
  "markets",
  "insights",
  "contact",
];

export default function useActiveSection() {
  const [activeSection, setActiveSection] = useState("home");
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const updateSections = () => {
      setIsScrolled(window.scrollY > 30);

      let current = "home";

      SECTION_IDS.forEach((id) => {
        const element =
          id === "home"
            ? document.body
            : document.getElementById(id);

        if (!element) return;

        const top =
          id === "home"
            ? 0
            : element.getBoundingClientRect().top;

        if (top <= 180) {
          current = id;
        }
      });

      setActiveSection(current);
    };

    updateSections();

    window.addEventListener("scroll", updateSections, {
      passive: true,
    });

    return () =>
      window.removeEventListener("scroll", updateSections);
  }, []);

  return {
    activeSection,
    isScrolled,
  };
}