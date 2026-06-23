const colorMap: Record<string, string> = {
  'brand-blue': '#0a84ff',
  'brand-teal': '#30d158',
  'brand-purple': '#bf5af2',
  'brand-amber': '#ffd60a',
  'brand-coral': '#ff453a',
  'brand-green': '#30d158',
  'brand-cyan': '#64d2ff',
}

interface SectionHeaderProps {
  title: string
  subtitle?: string
  tag?: string
  tagColor?: string
}

function hexToRgb(hex: string): string {
  const r = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
  return r ? `${parseInt(r[1], 16)}, ${parseInt(r[2], 16)}, ${parseInt(r[3], 16)}` : '10, 132, 255'
}

export default function SectionHeader({ title, subtitle, tag, tagColor = 'brand-blue' }: SectionHeaderProps) {
  const color = colorMap[tagColor] || colorMap['brand-blue']
  const rgb = hexToRgb(color)

  return (
    <div className="mb-10">
      {tag && (
        <span
          className="inline-block px-3 py-1 rounded-md text-[11px] font-medium font-mono mb-4"
          style={{
            background: `rgba(${rgb}, 0.10)`,
            border: `1px solid rgba(${rgb}, 0.25)`,
            color,
          }}
        >
          {tag}
        </span>
      )}
      <h2 className="text-text-primary text-2xl md:text-3xl font-semibold tracking-tight mb-2">
        {title}
      </h2>
      {subtitle && (
        <p className="text-text-secondary text-[15px] leading-relaxed max-w-xl">
          {subtitle}
        </p>
      )}
    </div>
  )
}
