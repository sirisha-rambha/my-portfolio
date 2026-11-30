
import SectionHeading from './SectionHeading'

const strengths = [
  'Backend architecture and API development',
  'Event-driven and asynchronous processing',
  'Financial and energy trading systems',
  'Database optimisation and data processing',
  'AWS cloud infrastructure and automation',
  'Testing, code reviews and production support',
]

export default function About() {
  return (
    <section id="about" className="bg-white px-6 py-24 md:px-12 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          title="Engineering with purpose and curiosity."
          description="A little about my journey, the systems I've worked on and the way I approach engineering."
        />

        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <p className="text-lg leading-9 text-gray-700">
              I'm a Python Backend Engineer with over 7.5 years of experience
              developing enterprise applications across financial services
              and energy trading.
            </p>

            <p className="mt-6 leading-8 text-gray-600">
              My experience spans backend development, REST APIs,
              event-driven architectures, high-volume data processing,
              database optimisation and AWS infrastructure. I've worked
              on systems where reliability, performance and accuracy
              directly impact business operations.
            </p>

            <p className="mt-6 leading-8 text-gray-600">
              Over the years, I've enjoyed taking ownership beyond writing
              code — from understanding business requirements and designing
              solutions to reviewing code, supporting production systems
              and improving engineering processes.
            </p>

            <p className="mt-6 leading-8 text-gray-600">
              I'm now broadening my skills in React, TypeScript and
              Generative AI, with an interest in building intelligent,
              end-to-end applications.
            </p>
          </div>

          <div className="rounded-3xl bg-[#f7f6f2] p-7 md:p-9">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#66836b]">
              What I bring to a team
            </p>

            <h3 className="mt-4 text-2xl font-semibold text-[#202923]">
              Strong backend foundations. A broader engineering perspective.
            </h3>

            <div className="mt-8 space-y-5">
              {strengths.map((strength, index) => (
                <div key={strength} className="flex items-start gap-4">
                  <span className="mt-0.5 text-sm font-semibold text-[#78947b]">
                    0{index + 1}
                  </span>

                  <p className="text-sm leading-6 text-gray-700">
                    {strength}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
