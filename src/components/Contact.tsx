export default function Contact() {
  return (
    <>
      <section
        id="contact"
        className="bg-[#202923] py-14 text-[#f7f6f2] md:py-16"
      >
        <div className="mx-auto max-w-6xl px-6 md:px-12">
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#a6b9a5]">
            Get in touch
          </p>

          <h2 className="mt-2 text-3xl font-semibold">Let's connect.</h2>

          <p className="mt-3 max-w-xl text-sm leading-relaxed text-gray-300">
            Open to interesting backend and full-stack opportunities. Feel free
            to reach out.
          </p>

          <div className="mt-7 flex flex-wrap gap-x-7 gap-y-4 text-sm font-medium">
            <a
              href="mailto:sirirambha@gmail.com"
              className="transition-colors hover:text-[#a6c2a8]"
            >
              Email ↗
            </a>

            <a
              href="https://www.linkedin.com/in/sirisha-rambha-447b4a132/"
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-[#a6c2a8]"
            >
              LinkedIn ↗
            </a>

            <a
              href="https://github.com/sirisha-rambha"
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-[#a6c2a8]"
            >
              GitHub ↗
            </a>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-[#202923] py-5">
        <div className="mx-auto max-w-6xl px-6 text-center text-xs text-gray-400 md:px-12">
          © {new Date().getFullYear()} Sirisha Rambha. All rights reserved.
        </div>
      </footer>
    </>
  );
}
