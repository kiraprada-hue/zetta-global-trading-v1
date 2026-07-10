import Image from "next/image";

import Button from "@/components/ui/Button";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden"
    >
      <Image
        src="/images/hero/hero.webp"
        alt="Global Trading"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />

      <div className="absolute inset-0 bg-black/50" />

      <div
        className="
          absolute
          inset-y-0
          left-0
          w-full
          lg:w-[70%]
          xl:w-[58%]
          bg-gradient-to-r
          from-[#1A1D21]
          via-[#1A1D21]/88
          to-transparent
        "
      />

      <div
        className="
          relative
          z-10
          mx-auto
          flex
          min-h-screen
          max-w-[1440px]
          items-center
          px-4
          pt-28
          pb-16
          sm:px-6
          md:px-8
          lg:px-10
          xl:px-12
        "
      >
        <div className="w-full max-w-2xl">

          <p
            className="
              mb-5
              text-xs
              sm:text-sm
              uppercase
              tracking-[0.28em]
              text-[#D4AF37]
            "
          >
            International Trading Company
          </p>

          <h1
            className="
              text-4xl
              font-semibold
              leading-[1.05]
              text-white
              sm:text-5xl
              lg:text-6xl
              xl:text-7xl
            "
          >
            Connecting
            <br />
            Global Markets
          </h1>

          <p
            className="
              mt-7
              max-w-xl
              text-base
              leading-8
              text-white/80
              sm:text-lg
              sm:leading-9
            "
          >
            ZETTA GLOBAL TRADING provides international sourcing,
            procurement and supply chain solutions connecting
            manufacturers, suppliers and customers worldwide.
          </p>

          <div
            className="
              mt-10
              flex
              flex-col
              gap-4
              sm:flex-row
              sm:flex-wrap
            "
          >
            <Button href="#contact">
              Contact Us
            </Button>

            <Button
              href="#company"
              variant="secondary"
            >
              Learn More
            </Button>
          </div>

          <div
            className="
              mt-16
              sm:mt-20
              rounded-[34px]
              border
              border-[#D4AF37]/80
              bg-transparent
              p-6
              sm:p-8
              lg:p-9
              transition-all
              duration-500
              hover:bg-[#D4AF37]
              hover:border-[#D4AF37]
            "
          >
            <div
              className="
                grid
                grid-cols-1
                gap-4
                rounded-[28px]
                border
                border-white/10
                bg-white/5
                p-6
                sm:p-7
                backdrop-blur-xl
                sm:grid-cols-3
                sm:gap-0
              "
            >
              <div
                className="
                  flex
                  items-center
                  gap-4
                  rounded-2xl
                  p-5
                "
              >
                <img
                  src="/images/icons/globe.png"
                  alt=""
                  className="h-11 w-11 flex-shrink-0"
                />

                <div>
                  <p className="text-2xl font-semibold text-white">
                    50+
                  </p>

                  <p className="text-sm text-white/60">
                    Global Markets
                  </p>
                </div>
              </div>
                            <div
                className="
                  flex
                  items-center
                  gap-4
                  border-t
                  border-white/10
                  p-5
                  sm:border-t-0
                  sm:border-l
                "
              >
                <img
                  src="/images/icons/network.png"
                  alt=""
                  className="h-11 w-11 flex-shrink-0"
                />

                <div>
                  <p className="text-2xl font-semibold text-white">
                    100+
                  </p>

                  <p className="text-sm text-white/60">
                    Trusted Partners
                  </p>
                </div>
              </div>

              <div
                className="
                  flex
                  items-center
                  gap-4
                  border-t
                  border-white/10
                  p-5
                  sm:border-t-0
                  sm:border-l
                "
              >
                <img
                  src="/images/icons/shield.png"
                  alt=""
                  className="h-11 w-11 flex-shrink-0"
                />

                <div>
                  <p className="text-2xl font-semibold text-white">
                    24/7
                  </p>

                  <p className="text-sm text-white/60">
                    Business Support
                  </p>
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}