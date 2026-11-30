import { useEffect, useState } from "react";

import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Education from "./components/Education";
import Contact from "./components/Contact";

const navItems = [
  { label: "Home", id: "home" },
  { label: "Experience", id: "experience" },
  { label: "Projects", id: "projects" },
  { label: "Skills", id: "skills" },
  { label: "Education", id: "education" },
  { label: "Contact", id: "contact" },
];

export default function App() {
  const [activeSection, setActiveSection] = useState("home");
  const [scrollProgress, setScrollProgress] = useState(0);

  // Track current section
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visibleSections.length > 0) {
          setActiveSection(visibleSections[0].target.id);
        }
      },
      {
        rootMargin: "-20% 0px -65% 0px",
        threshold: 0,
      },
    );

    navItems.forEach(({ id }) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  // Track page scroll progress
  useEffect(() => {
    const updateProgress = () => {
      const scrollableHeight =
        document.documentElement.scrollHeight - window.innerHeight;

      if (scrollableHeight <= 0) {
        setScrollProgress(0);
        return;
      }

      const progress = (window.scrollY / scrollableHeight) * 100;

      setScrollProgress(Math.min(100, Math.max(0, progress)));
    };

    updateProgress();

    window.addEventListener("scroll", updateProgress, {
      passive: true,
    });

    window.addEventListener("resize", updateProgress);

    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#f7f6f2] text-[#202923]">
      {/* Sticky Navigation */}
      <header className="sticky top-0 z-50 border-b border-[#e5e4dc] bg-[#f7f6f2]/95 backdrop-blur-md">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5 md:px-12">
          <a
            href="#home"
            onClick={() => setActiveSection("home")}
            className="shrink-0 text-xl font-semibold tracking-tight"
          >
            <i>Sirisha Rambha</i>
            <span className="text-[#78947b]">.</span>
          </a>

          <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-gray-600 sm:gap-6 sm:text-sm">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setActiveSection(item.id)}
                aria-current={
                  activeSection === item.id ? "location" : undefined
                }
                className={`relative py-2 transition-colors duration-200 hover:text-[#45664c] ${
                  activeSection === item.id
                    ? "font-semibold text-[#45664c]"
                    : ""
                }`}
              >
                {item.label}

                {/* Active underline */}
                <span
                  className={`absolute bottom-0 left-0 h-[2px] w-full origin-left rounded-full bg-[#78947b] transition-transform duration-300 ${
                    activeSection === item.id ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </a>
            ))}
          </div>
        </nav>

        {/* Scroll Progress Bar */}
        <div className="h-[3px] w-full bg-[#e5e4dc]">
          <div
            className="h-full bg-[#78947b] transition-[width] duration-150 ease-out"
            style={{ width: `${scrollProgress}%` }}
          />
        </div>
      </header>

      <main>
        {/* Hero */}
        <section
          id="home"
          className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-16 md:grid-cols-[1.5fr_1fr] md:px-12 md:py-20"
        >
          <div>
            <p className="text-sm font-medium tracking-wide text-[#78947b]">
              HELLO, I'M SIRISHA RAMBHA
            </p>

            <h1 className="mt-4 text-4xl font-semibold leading-tight tracking-tight md:text-5xl">
              Python Backend Engineer based in Hyderabad, India.
            </h1>

            <p className="mt-5 max-w-xl text-sm leading-7 text-gray-600 md:text-base">
              I'm a Python Backend Engineer with 7.5+ years of experience
              building enterprise applications across financial services and
              energy trading.
            </p>

            <p className="mt-4 max-w-xl text-sm leading-7 text-gray-600 md:text-base">
              I enjoy solving complex engineering problems, designing reliable
              backend systems and translating business requirements into
              practical solutions. My experience covers the development
              lifecycle, from understanding requirements and designing solutions
              to deployment and production support.
            </p>

            <p className="mt-4 max-w-xl text-sm leading-7 text-gray-600 md:text-base">
              I'm also expanding my engineering skills into React, TypeScript
              and Generative AI, with an interest in building intelligent,
              end-to-end applications.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-5">
              <a
                href="/Sirisha-Rambha-CV.pdf"
                download
                className="rounded-full bg-[#45664c] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#344f3a]"
              >
                Download CV ↓
              </a>

              <a
                href="#contact"
                className="text-sm font-medium underline underline-offset-4 transition hover:text-[#78947b]"
              >
                Get in touch ↗
              </a>
            </div>
          </div>

          {/* Profile photo */}
          <div className="flex justify-center md:justify-end">
            <img
              src="/profile.jpeg"
              alt="Sirisha Rambha"
              className="h-52 w-52 rounded-full border-4 border-white object-cover object-center shadow-md md:h-64 md:w-64"
            />
          </div>
        </section>

        {/* Portfolio sections */}
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Contact />
      </main>
    </div>
  );
}
