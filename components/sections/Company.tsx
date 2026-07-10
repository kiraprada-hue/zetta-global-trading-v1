import Image from "next/image";

import Section from "@/components/ui/Section";
import Button from "@/components/ui/Button";
import FadeIn from "@/components/animations/FadeIn";

export default function Company() {
  return (
    <Section
      id="company"
      className="bg-[#1A1D21]"
    >
      <FadeIn>

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20 items-center">

          {/* LEFT */}

          <div>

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
              Company
            </p>

            <h2
              className="
                max-w-xl
                text-4xl
                font-semibold
                leading-tight
                text-white
                sm:text-5xl
              "
            >
              Trusted
              <br />
              International
              <br />
              Trading Partner
            </h2>

            <p
              className="
                mt-7
                max-w-lg
                text-base
                leading-8
                text-white/70
                sm:text-lg
                sm:leading-9
              "
            >
              We connect manufacturers, suppliers and buyers
              through reliable sourcing, procurement and
              international trade solutions tailored for
              long-term business success.
            </p>

            <div className="mt-10">
              <Button href="#products">
                Explore Products
              </Button>
            </div>

          </div>

          {/* RIGHT */}

          <div
            className="
              rounded-3xl
              border
              border-white/10
              bg-white/5
              p-6
              sm:p-8
              lg:p-10
              backdrop-blur-xl
              shadow-[0_25px_80px_rgba(0,0,0,0.35)]
              transition-all
              duration-500
              hover:bg-white/8
              hover:border-[#D4AF37]/25
              flex
              flex-col
            "
          >

            {/* Partnership */}

            <div className="group flex items-start gap-4 sm:gap-6">

              <Image
                src="/images/icons/partnership.png"
                alt="Partnership"
                width={64}
                height={64}
                className="h-12 w-12 sm:h-16 sm:w-16 transition-transform duration-500 group-hover:scale-110"
              />

              <div>

                <h3 className="text-xl sm:text-2xl font-semibold text-white">
                  Long-Term Partnerships
                </h3>

                <p className="mt-3 leading-7 sm:leading-8 text-white/65">
                  Building trusted relationships with suppliers,
                  manufacturers and customers worldwide.
                </p>

              </div>

            </div>

            <div className="my-6 sm:my-8 h-px bg-white/10" />

            {/* Experience */}

            <div className="group flex items-start gap-4 sm:gap-6">

              <Image
                src="/images/icons/experience.png"
                alt="Experience"
                width={64}
                height={64}
                className="h-12 w-12 sm:h-16 sm:w-16 transition-transform duration-500 group-hover:scale-110"
              />

              <div>

                <h3 className="text-xl sm:text-2xl font-semibold text-white">
                  International Experience
                </h3>

                <p className="mt-3 leading-7 sm:leading-8 text-white/65">
                  Deep understanding of global procurement,
                  logistics and international trade operations.
                </p>

              </div>

            </div>

            <div className="my-10 sm:my-12 h-px bg-white/10" />

            {/* Quality */}

            <div className="group flex items-start gap-4 sm:gap-6">

              <Image
                src="/images/icons/quality.png"
                alt="Quality"
                width={64}
                height={64}
                className="h-12 w-12 sm:h-16 sm:w-16 transition-transform duration-500 group-hover:scale-110"
              />

              <div>

                <h3 className="text-xl sm:text-2xl font-semibold text-white">
                  Quality Assurance
                </h3>

                <p className="mt-3 leading-7 sm:leading-8 text-white/65">
                  Every supplier is carefully selected to ensure
                  reliability, consistency and premium standards.
                </p>

              </div>

            </div>

          </div>

        </div>

      </FadeIn>
    </Section>
  );
}