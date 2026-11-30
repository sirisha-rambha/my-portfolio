export default function Education() {
  return (
    <section id="education" className="bg-[#f7f6f2] py-14 md:py-16">
      <div className="mx-auto max-w-6xl px-6 md:px-12">
        <div className="mb-7">
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#78947b]">
            Academic background
          </p>

          <h2 className="mt-2 text-2xl font-semibold text-[#202923]">
            Education
          </h2>
        </div>

        <article className="rounded-3xl border border-[#e7e8e1] bg-white p-6 transition-shadow hover:shadow-md md:flex md:items-center md:justify-between md:p-8">
          <div>
            <h3 className="text-lg font-semibold text-[#202923]">
              B.Tech – Computer Science & Engineering
            </h3>

            <p className="mt-2 text-sm leading-relaxed text-gray-600">
              Indian Institute of Information Technology, Design and
              Manufacturing, Jabalpur (IIITDMJ)
            </p>
          </div>

          <span className="mt-4 inline-block text-sm font-medium text-[#78947b] md:mt-0 md:pl-8">
            2015 – 2019
          </span>
        </article>
      </div>
    </section>
  );
}
