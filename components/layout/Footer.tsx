import Link from "next/link";

import company from "@/data/company";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#1A1D21]">
      <div className="mx-auto flex w-full max-w-350 flex-col gap-12 px-6 py-16 md:px-8 lg:px-10 xl:px-12">

        <div className="flex flex-col justify-between gap-10 lg:flex-row">

          <div className="max-w-md">

            <h3 className="text-2xl font-semibold text-white">
              {company.name}
            </h3>

            <p className="mt-5 leading-8 text-white/70">
              {company.description}
            </p>

          </div>

          <div className="flex flex-col gap-4 text-white/70">

            <a
              href={company.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-[#D4AF37]"
            >
              WhatsApp
            </a>

            <a
              href={company.telegram || "#"}
              className="transition hover:text-[#D4AF37]"
            >
              Telegram
            </a>

            <a
              href={`mailto:${company.email}`}
              className="transition hover:text-[#D4AF37]"
            >
              {company.email}
            </a>

            <p>{company.address}</p>

          </div>

        </div>

        <div className="flex flex-col items-center justify-between gap-6 border-t border-white/10 pt-8 text-sm text-white/50 md:flex-row">

          <p>{company.copyright}</p>

          <Link
            href="/privacy"
            className="transition hover:text-[#D4AF37]"
          >
            Privacy Policy
          </Link>

        </div>

      </div>
    </footer>
  );
}