const colorMap: Record<string, string> = {
  'brand-blue': '#6c8cff',
  'brand-teal': '#2dd4bf',
  'brand-purple': '#8b5cf6',
  'brand-amber': '#f0b429',
  'brand-coral': '#ff6b6b',
  'brand-green': '#34d399',
}

interface SectionHeaderProps {
  title: string
  subtitle?: string
  tag?: string
  tagColor?: string
}

export default function SectionHeader({ title, subtitle, tag, tagColor = 'brand-blue' }: SectionHeaderProps) {
  const color = colorMap[tagColor] || colorMap['brand-blue']
  const hexToRgb = (hex: string) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
    return result
      ? `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}`
      : '108, 140, 255'
  }
  const rgb = hexToRgb(color)

  return (
    <div className="mb-10">
      {tag && (
        <span
          className="inline-block px-3 py-1 rounded-md text-xs font-medium font-mono mb-4"
          style={{
            background: `rgba(${rgb}, 0.1)`,
            border: `1px solid rgba(${rgb}, 0.3)`,
            color,
          }}
        >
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
