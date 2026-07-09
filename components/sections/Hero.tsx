import Image from "next/image";

import Button from "@/components/ui/Button";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative h-screen overflow-hidden"
    >
      <Image
        src="/images/hero/hero.webp"
        alt="Global Trading"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />

      <div className="absolute inset-0 bg-black/45" />

      <div className="absolute inset-y-0 left-0 w-full md:w-[70%] lg:w-[55%] bg-gradient-to-r from-[#1A1D21] via-[#1A1D21]/85 to-transparent" />

      <div
        className="
          relative
          z-10
          mx-auto
          flex
          h-full
          max-w-[1400px]
          items-center
          px-6
          md:px-8
          lg:px-10
          xl:px-12
        "
      >
        <div className="max-w-2xl">

          <p className="mb-6 text-sm uppercase tracking-[0.35em] text-[#D4AF37]">
            International Trading Company
          </p>

          <h1 className="text-5xl font-semibold leading-[1.05] text-white md:text-6xl xl:text-7xl">
            Connecting
            <br />
            Global Markets
          </h1>

          <p className="mt-8 max-w-xl text-base sm:text-lg leading-8 sm:leading-9 text-white/80">
            ZETTA GLOBAL TRADING provides international sourcing,
            procurement and supply chain solutions connecting
            manufacturers, suppliers and customers worldwide.
          </p>

          <div className="mt-12 flex flex-wrap gap-5">

            <Button href="#contact">
              Contact Us
            </Button>

            <Button
              href="#company"
              variant="secondary"
            >
              Learn More
              <div
  className="
    mt-14
    inline-flex
    items-center
    gap-8
    rounded-3xl
    border
    border-white/10
    bg-white/5
    px-8
    py-6
    backdrop-blur-xl
  "
>

  <div className="flex items-center gap-4">
    <img
      src="/images/icons/globe.png"
      alt=""
      className="h-12 w-12"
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

  <div className="h-12 w-px bg-white/10" />

  <div className="flex items-center gap-4">
    <img
      src="/images/icons/network.png"
      alt=""
      className="h-12 w-12"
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

  <div className="h-12 w-px bg-white/10" />

  <div className="flex items-center gap-4">
    <img
      src="/images/icons/shield.png"
      alt=""
      className="h-12 w-12"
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
            </Button>

          </div>

        </div>
      </div>
    </section>
  );
}