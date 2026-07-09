import Image from "next/image";

import FadeIn from "@/components/animations/FadeIn";
import Section from "@/components/ui/Section";

const services = [
  {
    title: "Global Sourcing",
    image: "/images/services/global-sourcing.webp",
    description:
      "Reliable sourcing from trusted manufacturers and suppliers across international markets.",
  },
  {
    title: "Procurement",
    image: "/images/services/procurement.webp",
    description:
      "Professional procurement services ensuring quality, efficiency and competitive pricing.",
  },
  {
    title: "Quality Control",
    image: "/images/services/quality-control.webp",
    description:
      "Strict inspection procedures guaranteeing compliance with international quality standards.",
  },
  {
    title: "International Logistics",
    image: "/images/services/logistics.webp",
    description:
      "Efficient transportation by sea, air and land with complete shipment coordination.",
  },
  {
    title: "Supply Chain Management",
    image: "/images/services/supply-chain.webp",
    description:
      "Optimized supply chain solutions designed for reliability, transparency and growth.",
  },
  {
    title: "Custom Trade Solutions",
    image: "/images/services/trade-solutions.webp",
    description:
      "Tailor-made trading strategies adapted to your products, markets and business goals.",
  },
];

export default function Services() {
  return (
    <Section id="services">
      <FadeIn>

        <div className="mb-20">

          <p className="mb-4 text-sm uppercase tracking-[0.35em] text-[#D4AF37]">
            Services
          </p>

          <h2 className="max-w-3xl text-5xl font-semibold leading-tight text-white">
            Comprehensive Trading Services
          </h2>

          <p className="mt-6 max-w-2xl text-lg leading-9 text-white/70">
            End-to-end international trading solutions supporting
            every stage of your global supply chain.
          </p>

        </div>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">

          {services.map((item) => (

            <article
              key={item.title}
              className="
                group
                overflow-hidden
                rounded-[32px]
                border
                border-white/10
                bg-[#20242A]
                transition-all
                duration-500
                hover:-translate-y-2
                hover:border-[#D4AF37]/40
                hover:shadow-[0_30px_90px_rgba(212,175,55,0.18)]
              "
            >

              <div className="relative h-72 overflow-hidden">

                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width:768px) 100vw,
                         (max-width:1280px) 50vw,
                         33vw"
                  className="
                    object-cover
                    transition-transform
                    duration-700
                    group-hover:scale-110
                  "
                />

                <div
                  className="
                    absolute
                    inset-0
                    bg-gradient-to-t
                    from-black/80
                    via-black/20
                    to-transparent
                    transition-all
                    duration-500
                    group-hover:from-black/55
                    group-hover:via-black/5
                  "
                />

                <div
                  className="
                    absolute
                    inset-0
                    bg-[#D4AF37]/0
                    transition-all
                    duration-500
                    group-hover:bg-[#D4AF37]/10
                  "
                />

              </div>

              <div
                className="
                  p-8
                  transition-all
                  duration-500
                  group-hover:bg-white/[0.02]
                "
              >

                <div
                  className="
                    mb-6
                    h-[2px]
                    w-12
                    bg-[#D4AF37]
                    transition-all
                    duration-500
                    group-hover:w-24
                  "
                />

                <h3 className="text-2xl font-semibold text-white">
                  {item.title}
                </h3>

                <p className="mt-4 leading-8 text-white/65">
                  {item.description}
                </p>

                <div
                  className="
                    mt-8
                    flex
                    items-center
                    gap-3
                  "
                >

                  <span
                    className="
                      text-sm
                      font-semibold
                      uppercase
                      tracking-[0.25em]
                      text-[#D4AF37]
                      opacity-0
                      transition-all
                      duration-500
                      group-hover:opacity-100
                    "
                  >
                    Learn More
                  </span>

                  <span
                    className="
                      text-xl
                      text-[#D4AF37]
                      opacity-0
                      transition-all
                      duration-500
                      group-hover:translate-x-2
                      group-hover:opacity-100
                    "
                  >
                    →
                  </span>

                </div>

              </div>

            </article>

          ))}

        </div>

      </FadeIn>
    </Section>
  );
}