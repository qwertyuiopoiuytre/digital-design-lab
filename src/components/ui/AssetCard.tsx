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

// 基于 category 的默认颜色
const categoryDefaults: Record<string, string> = {
  project: '#6c8cff',
  industry: '#2dd4bf',
  ai: '#8b5cf6',
  opensource: '#f0b429',
}

const categoryLabel: Record<string, string> = {
  project: '项目',
  industry: '行业',
  ai: 'AI',
  opensource: '开源',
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
  const color = accentColor || categoryDefaults[category] || '#6c8cff'

  // 将 hex 解析为 rgb 用于透明度
  const hexToRgb = (hex: string) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
    return result
      ? `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}`
      : '108, 140, 255'
  }
  const rgb = hexToRgb(color)

  return (
    <div
      onClick={onClick}
      className="group cursor-pointer rounded-xl bg-bg-secondary border border-border-primary hover:border-border-secondary transition-all duration-300 overflow-hidden"
      style={{ '--accent': color, '--accent-rgb': rgb } as React.CSSProperties}
    >
      {/* 封面区 */}
      <div className="aspect-[16/10] bg-bg-tertiary relative overflow-hidden">
        {/* 渐变背景 */}
        <div
          className="absolute inset-0"
          style={{
            background: `radial-gradient(ellipse at 30% 50%, rgba(${rgb}, 0.18) 0%, transparent 70%)`,
          }}
        />

        {/* 网格纹理 */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)`,
            backgroundSize: '32px 32px',
          }}
        />

        {/* 中央图标 */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div
            className="w-14 h-14 rounded-2xl flex items-center justify-center"
            style={{
              background: `rgba(${rgb}, 0.12)`,
              border: `1px solid rgba(${rgb}, 0.3)`,
            }}
          >
            {mediaType === 'video' ? (
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" style={{ color }}>
                <path d="M6 4.5L15.5 10L6 15.5V4.5Z" fill="currentColor" />
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" style={{ color }}>
                <rect x="3" y="5" width="14" height="10" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
                <circle cx="7.5" cy="8.5" r="1" fill="currentColor" />
                <path d="M3 13L7 10L10 12L13 9L17 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            )}
          </div>
        </div>

        {/* 右上角标签 */}
        <div className="absolute top-3 right-3">
          <span
            className="px-2.5 py-1 rounded-md text-xs font-medium"
            style={{
              background: `rgba(${rgb}, 0.12)`,
              border: `1px solid rgba(${rgb}, 0.3)`,
              color,
            }}
          >
            {categoryLabel[category]}
          </span>
        </div>

        {/* 左下角年份 */}
        {year && (
          <div className="absolute bottom-3 left-3">
            <span className="text-text-tertiary text-xs font-mono">{year}</span>
          </div>
        )}

        {/* 右下角媒体类型 */}
        {mediaType === 'video' && (
          <div className="absolute bottom-3 right-3">
            <span className="text-text-tertiary text-xs font-mono">VIDEO</span>
          </div>
        )}

        {/* hover 时的光晕遮罩 */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            background: `radial-gradient(ellipse at 50% 50%, rgba(${rgb}, 0.08) 0%, transparent 60%)`,
          }}
        />
      </div>

      {/* 内容区 */}
      <div className="p-5">
        <h3
          className="text-text-primary font-medium text-base mb-1 group-hover:transition-colors duration-200"
          style={{ '--tw-text-opacity': 1 } as React.CSSProperties}
        >
          <span className="group-hover:text-[var(--accent)] transition-colors duration-200">{title}</span>
        </h3>
        <p className="text-text-tertiary text-xs mb-3 font-mono">{subtitle}</p>
        <p className="text-text-secondary text-sm line-clamp-2 leading-relaxed">{description}</p>
        <div className="flex flex-wrap gap-1.5 mt-4">
          {tags.slice(0, 4).map((tag) => (
            <span
              key={tag}
              className="px-2 py-0.5 rounded text-xs font-mono text-text-tertiary bg-bg-tertiary border border-border-primary"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
