import SectionHeading from "./SectionHeading";

const projects = [
  {
    number: "01",
    company: "Power Exchange India Limited",
    period: "May 2019 – June 2025",
    title: "Energy Trading Platform",
    category: "ENERGY & FINANCIAL TECHNOLOGY",
    overview:
      "Developed and enhanced backend systems for an energy exchange platform supporting daily, weekly and monthly trading products. The platform handled critical exchange operations, from order placement and matching to trade generation, settlement-related workflows and regulatory reporting.",

    areas: [
      {
        title: "Trading & Exchange Workflows",
        details:
          "Developed product functionality covering order management, order processing, matching algorithms, trade generation, market watch, risk management, margin calculations, margin block/release, clearing and transaction processing.",
      },
      {
        title: "Backend Architecture & APIs",
        details:
          "Built backend services using Python, Django and FastAPI. Developed REST APIs for exchange members and regulatory integrations, with authentication, caching and API rate limiting.",
      },
      {
        title: "Asynchronous & Data Processing",
        details:
          "Implemented event-driven processing using Kafka, Celery and RabbitMQ. Used multiprocessing and multithreading for concurrent processing and performance-intensive workloads.",
      },
      {
        title: "Master Data & Reporting",
        details:
          "Developed applications for master data management and delivered Order Book, Trade Book, Charges and other business reports for exchange stakeholders.",
      },
      {
        title: "Cloud, Automation & DevOps",
        details:
          "Worked on AWS infrastructure, Lambda automation, secure SFTP integrations using AWS Transfer Family and Jenkins-based CI/CD pipelines for application deployments.",
      },
    ],

    technologies: [
      "Python",
      "Django",
      "FastAPI",
      "Django REST Framework",
      "PostgreSQL",
      "MongoDB",
      "Memcached",
      "Apache Kafka",
      "Celery",
      "RabbitMQ",
      "Multiprocessing",
      "Multithreading",
      "AWS",
      "AWS Transfer Family",
      "Jenkins",
      "React",
    ],
  },
  {
    number: "02",
    company: "EY | Client: Bank of America",
    period: "June 2025 – Present",
    title: "FX Trading & Financial Data Processing",
    category: "FINANCIAL SERVICES",
    overview:
      "Working on Python-based financial applications supporting FX trading, foreclosure and inter-entity novation workflows. The work involves event-driven processing, financial data enrichment, extraction, transformation and automated regulatory reporting.",

    areas: [
      {
        title: "Financial Products & Workflows",
        details:
          "Contributing to backend development for foreclosure and inter-entity novation workflows, supporting financial product processing and business operations.",
      },
      {
        title: "Event-Driven Processing",
        details:
          "Developing asynchronous workflows using message queues and XML-based event messages. Working on message processing, data enrichment, validation and XML generation.",
      },
      {
        title: "Large-Scale Data Processing",
        details:
          "Building automated Python jobs to extract, fetch, validate and transform large financial and trade datasets, including crores of records, using Pandas, NumPy and multiprocessing.",
      },
      {
        title: "Testing & Engineering Quality",
        details:
          "Improving unit and integration test coverage using PyTest, GitHub Copilot and AI-assisted development workflows. Participating in code reviews, debugging and solution design.",
      },
      {
        title: "Production & Reporting",
        details:
          "Supporting regulatory reporting workflows, application caching, production incident investigation, root-cause analysis and deployment validation.",
      },
    ],

    technologies: [
      "Python",
      "Pandas",
      "NumPy",
      "Multiprocessing",
      "Multithreading",
      "XML",
      "Message Queues",
      "Event-Driven Architecture",
      "Caching",
      "PyTest",
      "GitHub Copilot",
      "AI Agents",
    ],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="bg-[#f7f6f2] py-10 md:py-16">
      <div className="mx-auto max-w-6xl px-6 md:px-12">
        <SectionHeading
          title="Systems I've helped build."
          description="A closer look at the business-critical applications, products and engineering solutions I've contributed to throughout my career."
        />

        <div className="space-y-6">
          {projects.map((project) => (
            <article
              key={project.number}
              className="rounded-3xl border border-[#e5e4dc] bg-white p-6 md:p-9"
            >
              {/* Project Header */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs font-semibold tracking-[0.16em] text-[#78947b]">
                  {project.number} / {project.category}
                </p>

                <p className="text-xs text-gray-500">{project.period}</p>
              </div>

              <div className="mt-5">
                <h3 className="text-2xl font-semibold tracking-tight text-[#202923] md:text-3xl">
                  {project.title}
                </h3>

                <p className="mt-2 text-sm font-medium text-[#54745d]">
                  {project.company}
                </p>

                <p className="mt-4 max-w-4xl text-sm leading-7 text-gray-600 md:text-base">
                  {project.overview}
                </p>
              </div>

              {/* Areas of Contribution */}
              <div className="mt-7 border-t border-[#eeeeea] pt-6">
                <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#202923]">
                  What I worked on
                </h4>

                <div className="mt-5 grid gap-5 md:grid-cols-2">
                  {project.areas.map((area) => (
                    <div key={area.title}>
                      <h5 className="text-sm font-semibold text-[#45664c]">
                        {area.title}
                      </h5>

                      <p className="mt-2 text-sm leading-6 text-gray-600">
                        {area.details}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Technologies */}
              <div className="mt-7 border-t border-[#eeeeea] pt-6">
                <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#202923]">
                  Technologies & Tools
                </h4>

                <div className="mt-4 flex flex-wrap gap-2">
                  {project.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-full bg-[#f2f4ef] px-3 py-2 text-xs font-medium text-[#526b56]"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
