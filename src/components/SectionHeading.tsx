
type SectionHeadingProps = {
  title: string
  description?: string
}

export default function SectionHeading({
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div className="mb-12">

      <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[#202923] md:text-5xl">
        {title}
      </h2>

      {description && (
        <p className="mt-5 max-w-2xl text-base leading-8 text-gray-600">
          {description}
        </p>
      )}
    </div>
  )
}
