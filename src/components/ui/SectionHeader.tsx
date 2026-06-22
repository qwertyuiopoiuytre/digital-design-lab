interface SectionHeaderProps {
  title: string
  subtitle?: string
  tag?: string
  tagColor?: string
}

export default function SectionHeader({ title, subtitle, tag, tagColor = 'brand-blue' }: SectionHeaderProps) {
  return (
    <div className="mb-10">
      {tag && (
        <span className={`inline-block px-3 py-1 rounded-md bg-${tagColor}/10 border border-${tagColor}/30 text-${tagColor} text-xs font-medium font-mono mb-4`}>
          {tag}
        </span>
      )}
      <h2 className="text-text-primary text-2xl md:text-3xl font-medium leading-tight mb-2">
        {title}
      </h2>
      {subtitle && (
        <p className="text-text-secondary text-base leading-relaxed max-w-2xl">
          {subtitle}
        </p>
      )}
    </div>
  )
}
