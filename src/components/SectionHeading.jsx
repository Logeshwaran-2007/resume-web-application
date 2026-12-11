/**
 * Consistent minimalist section heading with numeric index and subtle accent line.
 */
export default function SectionHeading({ index, title, subtitle }) {
  return (
    <div className="mb-12">
      <div className="flex items-center gap-3 mb-3">
        <span className="font-mono text-xs font-semibold tracking-wider text-sky-400">
          {index}
        </span>
        <span className="h-px w-10 bg-gradient-to-r from-sky-400/70 to-transparent" />
      </div>
      <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-2.5 max-w-2xl text-sm sm:text-base text-slate-400 leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
