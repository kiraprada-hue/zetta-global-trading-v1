import FadeIn from "@/components/animations/FadeIn";
import Button from "@/components/ui/Button";
import Section from "@/components/ui/Section";

export default function Contact() {
  return (
    <Section id="contact">
      <FadeIn>

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">

          {/* LEFT */}

          <div>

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
              Contact
            </p>

            <h2
              className="
                max-w-xl
                text-4xl
                sm:text-5xl
                font-semibold
                leading-tight
                text-white
              "
            >
              Let's Build
              <br />
              Your Next
              <br />
              Trading Partnership
            </h2>

            <p
              className="
                mt-7
                max-w-lg
                text-base
                sm:text-lg
                leading-8
                sm:leading-9
                text-white/70
              "
            >
              Whether you are looking for reliable suppliers,
              procurement services or international logistics,
              our team is ready to support your business.
            </p>

            <div className="mt-10 space-y-7">

              <div>
                <p className="text-xs sm:text-sm uppercase tracking-[0.22em] text-[#D4AF37]">
                  Email
                </p>

                <p className="mt-2 text-base sm:text-lg text-white/85 break-all">
                  zetm16@proton.me
                </p>
              </div>

              <div>
                <p className="text-xs sm:text-sm uppercase tracking-[0.22em] text-[#D4AF37]">
                  WhatsApp
                </p>

                <p className="mt-2 text-base sm:text-lg text-white/85">
                  +371 2489 5504
                </p>
              </div>

              <div>
                <p className="text-xs sm:text-sm uppercase tracking-[0.22em] text-[#D4AF37]">
                  Address
                </p>

                <p className="mt-2 max-w-md leading-7 sm:leading-8 text-white/85">
                  GD. CITRA TOWER LT.2 B1,
                  JL. BENYAMIN SUEB A6,
                  Kemayoran,
                  Central Jakarta,
                  Indonesia
                </p>
              </div>

            </div>

          </div>

          {/* RIGHT */}

          <div
            className="
              rounded-3xl
              border
              border-white/10
              bg-[#20242A]
              p-6
              sm:p-8
              lg:p-10
              shadow-[0_30px_80px_rgba(0,0,0,0.35)]
            "
          >

            <h3 className="text-2xl sm:text-3xl font-semibold text-white">
              Send an Inquiry
            </h3>

            <p
              className="
                mt-4
                text-sm
                sm:text-base
                leading-7
                sm:leading-8
                text-white/65
              "
            >
              Tell us what products or services you are looking for.
              We will get back to you as soon as possible.
            </p>

            <form className="mt-8 sm:mt-10 space-y-5 sm:space-y-6">

              <input
                type="text"
                placeholder="Your Name"
                className="
                  w-full
                  rounded-2xl
                  border
                  border-white/10
                  bg-[#1A1D21]
                  px-5
                  py-4
                  text-white
                  outline-none
                  transition
                  focus:border-[#D4AF37]
                "
              />

              <input
                type="email"
                placeholder="Email Address"
                className="
                  w-full
                  rounded-2xl
                  border
                  border-white/10
                  bg-[#1A1D21]
                  px-5
                  py-4
                  text-white
                  outline-none
                  transition
                  focus:border-[#D4AF37]
                "
              />

              <input
                type="text"
                placeholder="Company"
                className="
                  w-full
                  rounded-2xl
                  border
                  border-white/10
                  bg-[#1A1D21]
                  px-5
                  py-4
                  text-white
                  outline-none
                  transition
                  focus:border-[#D4AF37]
                "
              />

              <textarea
                rows={6}
                placeholder="Describe your request..."
                className="
                  w-full
                  resize-none
                  rounded-2xl
                  border
                  border-white/10
                  bg-[#1A1D21]
                  px-5
                  py-4
                  text-white
                  outline-none
                  transition
                  focus:border-[#D4AF37]
                "
              />

              <Button href="#">
                Send Inquiry
              </Button>

            </form>

          </div>

        </div>

      </FadeIn>
    </Section>
  );
}