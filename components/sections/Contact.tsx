import FadeIn from "@/components/animations/FadeIn";
import Button from "@/components/ui/Button";
import Section from "@/components/ui/Section";

export default function Contact() {
  return (
    <Section id="contact">
      <FadeIn>

        <div className="grid gap-20 lg:grid-cols-2">

          {/* LEFT */}

          <div>

            <p className="mb-4 text-sm uppercase tracking-[0.35em] text-[#D4AF37]">
              Contact
            </p>

            <h2 className="max-w-xl text-5xl font-semibold leading-tight text-white">
              Let's Build
              <br />
              Your Next
              <br />
              Trading Partnership
            </h2>

            <p className="mt-8 max-w-lg text-lg leading-9 text-white/70">
              Whether you are looking for reliable suppliers,
              procurement services or international logistics,
              our team is ready to support your business.
            </p>

            <div className="mt-14 space-y-8">

              <div>
                <p className="text-sm uppercase tracking-[0.25em] text-[#D4AF37]">
                  Email
                </p>

                <p className="mt-2 text-lg text-white/85">
                  zetm16@proton.me
                </p>
              </div>

              <div>
                <p className="text-sm uppercase tracking-[0.25em] text-[#D4AF37]">
                  WhatsApp
                </p>

                <p className="mt-2 text-lg text-white/85">
                  +371 2489 5504
                </p>
              </div>

              <div>
                <p className="text-sm uppercase tracking-[0.25em] text-[#D4AF37]">
                  Address
                </p>

                <p className="mt-2 max-w-md leading-8 text-white/85">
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
              rounded-[36px]
              border
              border-white/10
              bg-[#20242A]
              p-10
              shadow-[0_30px_80px_rgba(0,0,0,0.35)]
            "
          >

            <h3 className="text-3xl font-semibold text-white">
              Send an Inquiry
            </h3>

            <p className="mt-4 leading-8 text-white/65">
              Tell us what products or services you are looking for.
              We will get back to you as soon as possible.
            </p>

            <form className="mt-10 space-y-6">

              <input
                type="text"
                placeholder="Your Name"
                className="
                  w-full
                  rounded-2xl
                  border
                  border-white/10
                  bg-[#1A1D21]
                  px-6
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
                  px-6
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
                  px-6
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
                  px-6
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