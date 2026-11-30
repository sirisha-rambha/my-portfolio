import SectionHeading from "./SectionHeading";

const experiences = [
  {
    company: "EY | Bank of America",
    role: "Manager",
    period: "June 2025 – Present",
    location: "Hyderabad, India",
  },
  {
    company: "Power Exchange India Limited",
    role: "Senior Software Developer",
    period: "May 2019 – June 2025",
    location: "Mumbai, India",
  },
];

export default function Experience() {
  return (
    <section id="experience" className="bg-[#f7f6f2]">
      <div className="mx-auto max-w-6xl px-6 md:px-12">
        <SectionHeading
          title="My professional journey."
          description="A timeline of my career and the roles I've held."
        />

        <div className="relative ml-2 space-y-6 border-l-2 border-[#dce3d9] pl-7 md:ml-4 md:pl-10">
          {experiences.map((experience, index) => (
            <article
              key={experience.company}
              className="relative rounded-3xl border border-[#e7e8e1] bg-white p-6 transition-shadow hover:shadow-md md:p-8"
            >
              {/* Timeline marker */}
              <span className="absolute -left-[37px] top-8 h-4 w-4 rounded-full border-4 border-[#f7f6f2] bg-[#78947b] md:-left-[49px]" />

              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#78947b]">
                    0{index + 1} / Experience
                  </p>

                  <h3 className="mt-2 text-xl font-semibold text-[#202923] md:text-2xl">
                    {experience.company}
                  </h3>

                  <p className="mt-2 font-medium text-[#54745d]">
                    {experience.role}
                  </p>
                </div>

                <div className="sm:text-right">
                  <p className="text-sm font-medium text-gray-700">
                    {experience.period}
                  </p>

                  <p className="mt-2 text-sm text-gray-500">
                    📍 {experience.location}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
