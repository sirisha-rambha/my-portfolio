import SectionHeading from "./SectionHeading";

const skillGroups = [
  {
    title: "Backend Development",
    skills: [
      "Python",
      "Django",
      "Django REST Framework",
      "FastAPI",
      "REST APIs",
      "JWT",
      "Bash",
    ],
  },
  {
    title: "Databases & Messaging",
    skills: [
      "PostgreSQL",
      "MongoDB",
      "Memcached",
      "Kafka",
      "RabbitMQ",
      "Celery",
      "SQL Optimisation",
    ],
  },
  {
    title: "Cloud & Infrastructure",
    skills: [
      "AWS EC2",
      "RDS",
      "S3",
      "Lambda",
      "VPC",
      "IAM",
      "CloudWatch",
      "Route 53",
      "Transfer Family",
      "Linux",
      "IIS",
    ],
  },
  {
    title: "Data Processing & Automation",
    skills: [
      "Pandas",
      "NumPy",
      "Multiprocessing",
      "Multithreading",
      "APScheduler",
      "Cron",
    ],
  },
  {
    title: "Frontend Development",
    skills: ["JavaScript", "React", "HTML", "CSS", "Bootstrap"],
  },
  {
    title: "Testing & Tools",
    skills: ["PyTest", "Git", "GitHub", "Bitbucket", "GitHub Copilot"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="bg-[#f0f1eb] py-10 md:py-10">
      <div className="mx-auto max-w-6xl px-6 md:px-12">
        <SectionHeading
          title="Skills & Technologies."
          description="The tools and technologies I use to build, scale and maintain backend applications."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <article
              key={group.title}
              className="rounded-3xl border border-[#dedfd5] bg-white p-6 transition-shadow hover:shadow-md"
            >
              <h3 className="mb-5 text-base font-semibold text-[#202923]">
                {group.title}
              </h3>

              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full bg-[#f2f4ef] px-3 py-2 text-xs font-medium text-[#526b56]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        <p className="mt-7 text-sm text-gray-600">
          <span className="font-semibold text-[#45664c]">
            Currently exploring:
          </span>{" "}
          TypeScript, full-stack development and Generative AI.
        </p>
      </div>
    </section>
  );
}
