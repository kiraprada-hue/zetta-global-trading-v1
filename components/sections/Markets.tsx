import Image from "next/image";

import FadeIn from "@/components/animations/FadeIn";
import Section from "@/components/ui/Section";

const regions = [
  "Europe",
  "Middle East",
  "Asia",
  "Africa",
  "North America",
  "South America",
];

const stats = [
  {
    value: "50+",
    label: "Countries",
  },
  {
    value: "100+",
    label: "Business Partners",
  },
  {
    value: "24/7",
    label: "Support",
  },
];

export default function Markets() {
  return (
    <Section id="markets">
      <FadeIn>

        <div className="mb-14 sm:mb-20">

          <p
            className="
              mb-4
              text-xs
              sm:text-sm
              uppercase
              tracking-[0.28em]
              text-[#D4AF37]
            "
          >
            Markets
          </p>

          <h2
            className="
              max-w-4xl
              text-4xl
              sm:text-5xl
              font-semibold
              leading-tight
              text-white
            "
          >
            Global Reach.
            <br />
            Local Expertise.
          </h2>

          <p
            className="
              mt-6
              max-w-3xl
              text-base
              sm:text-lg
              leading-8
              sm:leading-9
              text-white/70
            "
          >
            We connect manufacturers, suppliers and customers
            across international markets through reliable
            sourcing, logistics and long-term partnerships.
          </p>

        </div>

        <div
          className="
            overflow-hidden
            rounded-3xl
            border
            border-white/10
            bg-[#20242A]
            shadow-[0_30px_90px_rgba(0,0,0,0.35)]
          "
        >

          <div className="relative h-[420px] sm:h-[520px] lg:h-[620px]">

            <Image
              src="/images/markets/world-map.webp"
              alt="Global Markets"
              fill
              sizes="100vw"
              className="object-cover"
            />

            <div
              className="
                absolute
                inset-0
                bg-gradient-to-r
                from-[#1A1D21]/90
                via-[#1A1D21]/45
                to-transparent
              "
            />

            <div
              className="
                absolute
                left-6
                right-6
                top-6
                max-w-md
                sm:left-10
                sm:top-10
                lg:left-12
                lg:top-12
              "
            >

              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-white">
                Worldwide Trading Network
              </h3>

              <p
                className="
                  mt-5
                  text-sm
                  sm:text-base
                  leading-7
                  sm:leading-8
                  text-white/75
                "
              >
                Delivering sourcing, procurement and logistics
                solutions across major international markets.
              </p>

              <div className="mt-8 grid gap-3 sm:gap-4">

                {regions.map((region) => (

                  <div
                    key={region}
                    className="flex items-center gap-4"
                  >

                    <div
                      className="
                        h-3
                        w-3
                        rounded-full
                        bg-[#D4AF37]
                      "
                    />

                    <span className="text-sm sm:text-base text-white/90">
                      {region}
                    </span>

                  </div>

                ))}

              </div>

            </div>

          </div>

          <div
            className="
              grid
              border-t
              border-white/10
              grid-cols-1
              sm:grid-cols-3
            "
          >

            {stats.map((item) => (

              <div
                key={item.label}
                className="
                  border-white/10
                  p-6
                  sm:p-8
                  lg:p-10
                  text-center
                  transition-all
                  duration-500
                  hover:bg-white/[0.03]
                  sm:border-r
                  last:border-r-0
                  border-b
                  sm:border-b-0
                  last:border-b-0
                "
              >

                <div
                  className="
                    text-4xl
                    sm:text-5xl
                    font-semibold
                    text-[#D4AF37]
                  "
                >
                  {item.value}
                </div>

                <div
                  className="
                    mt-3
                    text-base
                    sm:text-lg
                    text-white/70
                  "
                >
                  {item.label}
                </div>

              </div>

            ))}

          </div>

        </div>

      </FadeIn>
    </Section>
  );
}