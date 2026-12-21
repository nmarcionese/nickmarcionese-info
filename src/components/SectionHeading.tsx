interface SectionHeadingProps {
  index: string;
  tag: string;
  title: string;
  subtitle?: string;
}

export function SectionHeading({ index, tag, title, subtitle }: SectionHeadingProps) {
  return (
    <div className="mb-12">
      <div className="mb-3 flex items-center gap-3 font-mono text-xs tracking-wider text-blue-400 uppercase">
        <span className="text-slate-500">{index}</span>
        <span>#{tag}</span>
        <span className="h-px flex-1 max-w-24 bg-gradient-to-r from-blue-500/50 to-transparent" />
      </div>
      <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-400">
          {subtitle}
        </p>
      )}
    </div>
  );
}
