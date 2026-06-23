interface AssetCardProps {
  id: string
  title: string
  subtitle: string
  description: string
  tags: string[]
  year?: number
  category: 'project' | 'industry' | 'ai' | 'opensource'
  accentColor?: string
  mediaType?: 'image' | 'video'
  link: string
  onClick?: () => void
}

const categoryDefaults: Record<string, string> = {
  project: '#0a84ff',
  industry: '#30d158',
  ai: '#bf5af2',
  opensource: '#ffd60a',
}

const categoryLabel: Record<string, string> = {
  project: '项目',
  industry: '行业',
  ai: 'AI',
  opensource: '开源',
}

function hexToRgb(hex: string): string {
  const r = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
  return r ? `${parseInt(r[1], 16)}, ${parseInt(r[2], 16)}, ${parseInt(r[3], 16)}` : '10, 132, 255'
}

export default function AssetCard({
  title,
  subtitle,
  description,
  tags,
  year,
  category,
  accentColor,
  mediaType,
  onClick,
}: AssetCardProps) {
  const color = accentColor || categoryDefaults[category] || '#0a84ff'
  const rgb = hexToRgb(color)

  return (
    <div
      onClick={onClick}
      className="group cursor-pointer glass-card-hover overflow-hidden"
    >
      {/* 封面区 */}
      <div className="aspect-[16/10] relative overflow-hidden" style={{ background: `rgba(${rgb}, 0.04)` }}>
        {/* 微妙的渐变 */}
        <div
          className="absolute inset-0 opacity-60"
          style={{
            background: `radial-gradient(ellipse at 30% 40%, rgba(${rgb}, 0.12) 0%, transparent 65%)`,
          }}
        />

        {/* 网格纹理 */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)`,
            backgroundSize: '28px 28px',
          }}
        />

        {/* 中央图标 */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div
            className="w-11 h-11 rounded-xl flex items-center justify-center backdrop-blur-xl"
            style={{
              background: `rgba(${rgb}, 0.08)`,
              border: `1px solid rgba(${rgb}, 0.18)`,
            }}
          >
            {mediaType === 'video' ? (
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ color }}>
                <path d="M5 4L13 8L5 12V4Z" fill="currentColor" />
              </svg>
            ) : (
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ color }}>
                <rect x="3" y="4.5" width="10" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.2" />
                <circle cx="5.5" cy="6.5" r="0.7" fill="currentColor" />
                <path d="M3 10L5.5 8L7 9L9 7L13 10" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            )}
          </div>
        </div>

        {/* 标签 */}
        <div className="absolute top-3 right-3">
          <span
            className="px-2 py-0.5 rounded-md text-[11px] font-medium backdrop-blur-xl"
            style={{
              background: `rgba(${rgb}, 0.08)`,
              border: `1px solid rgba(${rgb}, 0.18)`,
              color,
            }}
          >
            {categoryLabel[category]}
          </span>
        </div>

        {/* 年份 */}
        {year && (
          <div className="absolute bottom-3 left-3">
            <span className="text-text-tertiary text-[11px] font-mono">{year}</span>
          </div>
        )}
      </div>

      {/* 内容区 */}
      <div className="p-5">
        <h3 className="text-text-primary font-medium text-[15px] mb-0.5">
          <span className="group-hover:text-brand-blue transition-colors duration-300">{title}</span>
        </h3>
        <p className="text-text-tertiary text-[11px] mb-3 font-mono">{subtitle}</p>
        <p className="text-text-secondary text-[13px] line-clamp-2 leading-relaxed">{description}</p>
        <div className="flex flex-wrap gap-1.5 mt-3">
          {tags.slice(0, 4).map((tag) => (
            <span
              key={tag}
              className="px-2 py-0.5 rounded-md text-[11px] font-mono text-text-tertiary bg-bg-tertiary"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
