import FadeIn from "@/components/animations/FadeIn";
import Section from "@/components/ui/Section";

const insights = [
  {
    title: "International Trade",
    text: "Comprehensive expertise in international import and export operations, connecting manufacturers, suppliers and customers across global markets.",
  },
  {
    title: "Global Procurement",
    text: "Strategic sourcing solutions focused on quality, competitive pricing and long-term supplier relationships.",
  },
  {
    title: "Supply Chain Optimization",
    text: "Efficient coordination of procurement, transportation and distribution to improve operational performance.",
  },
  {
    title: "Quality Assurance",
    text: "Strict supplier verification and product inspection processes that ensure compliance with international standards.",
  },
  {
    title: "Market Intelligence",
    text: "Continuous analysis of global markets, helping clients identify new opportunities and reduce commercial risks.",
  },
  {
    title: "Business Partnership",
    text: "Building sustainable business relationships through transparency, reliability and professional trading practices.",
  },
];

export default function Insights() {
  return (
    <Section id="insights">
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
            Insights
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
            Industry Expertise That
            <br />
            Drives Global Trade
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
            Combining market knowledge, international experience and
            strategic sourcing to create reliable long-term trading
            partnerships worldwide.
          </p>

        </div>

        <div className="grid gap-6 md:grid-cols-2">

          {insights.map((item) => (

            <article
              key={item.title}
              className="
                group
                rounded-3xl
                border
                border-white/10
                bg-[#20242A]
                p-6
                sm:p-8
                lg:p-10
                transition-all
                duration-500
                hover:-translate-y-1
                hover:border-[#D4AF37]/40
                hover:bg-white/[0.02]
                hover:shadow-[0_20px_70px_rgba(212,175,55,0.12)]
              "
            >

              <div
                className="
                  mb-5
                  h-[2px]
                  w-12
                  bg-[#D4AF37]
                  transition-all
                  duration-500
                  group-hover:w-24
                "
              />

              <h3 className="text-xl sm:text-2xl font-semibold text-white">
                {item.title}
              </h3>

              <p
                className="
                  mt-5
                  text-sm
                  sm:text-base
                  leading-7
                  sm:leading-8
                  text-white/65
                "
              >
                {item.text}
              </p>

            </article>

          ))}

        </div>

      </FadeIn>
    </Section>
  );
}