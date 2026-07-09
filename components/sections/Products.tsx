import Image from "next/image";

import FadeIn from "@/components/animations/FadeIn";
import Section from "@/components/ui/Section";

const products = [
  {
    title: "Flowers",
    image: "/images/products/flowers.webp",
    description:
      "Fresh flowers sourced from trusted growers and delivered worldwide with reliable cold-chain logistics.",
  },
  {
    title: "Electronics",
    image: "/images/products/electronics.webp",
    description:
      "Consumer electronics and technology products supplied through verified manufacturing partners.",
  },
  {
    title: "Automotive Parts",
    image: "/images/products/automotive.webp",
    description:
      "Quality automotive components for OEM and aftermarket applications across global markets.",
  },
  {
    title: "Industrial Products",
    image: "/images/products/industrial.webp",
    description:
      "Industrial equipment, raw materials and engineered products for manufacturing industries.",
  },
  {
    title: "Consumer Goods",
    image: "/images/products/consumer.webp",
    description:
      "Everyday consumer products selected for quality, reliability and competitive international supply.",
  },
  {
    title: "Custom Sourcing",
    image: "/images/products/sourcing.webp",
    description:
      "Tailored sourcing solutions based on customer specifications, volumes and target markets.",
  },
];

export default function Products() {
  return (
    <Section id="products">
      <FadeIn>

        <div className="mb-20">

          <p className="mb-4 text-sm uppercase tracking-[0.35em] text-[#D4AF37]">
            Products
          </p>

          <h2 className="max-w-3xl text-5xl font-semibold leading-tight text-white">
            Products We Source & Supply
          </h2>

          <p className="mt-6 max-w-2xl text-lg leading-9 text-white/70">
            Reliable sourcing across multiple industries with trusted
            manufacturers and long-term partners.
          </p>

        </div>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">

          {products.map((item) => (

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