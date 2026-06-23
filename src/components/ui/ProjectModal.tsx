import { useEffect } from 'react'

interface Project {
  id: string
  title: string
  subtitle: string
  description: string
  tags: string[]
  year?: number
  category: string
  accentColor?: string
  mediaType?: 'image' | 'video'
  link: string
}

interface ProjectModalProps {
  project: Project | null
  onClose: () => void
}

const categoryLabel: Record<string, string> = {
  project: '项目资产',
  industry: '行业资产',
  ai: 'AI资产',
  opensource: '开源资产',
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  // ESC 关闭
  useEffect(() => {
    if (!project) return
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handler)
    // 禁止背景滚动
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handler)
      document.body.style.overflow = ''
    }
  }, [project, onClose])

  if (!project) return null

  const color = project.accentColor || '#6c8cff'
  const hexToRgb = (hex: string) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
    return result
      ? `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}`
      : '108, 140, 255'
  }
  const rgb = hexToRgb(color)

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8"
      onClick={onClose}
    >
      {/* 遮罩 */}
      <div className="absolute inset-0 bg-bg-primary/80 backdrop-blur-sm" />

      {/* 弹窗主体 */}
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl bg-bg-secondary border border-border-secondary shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* 关闭按钮 */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-lg bg-bg-tertiary border border-border-primary flex items-center justify-center text-text-secondary hover:text-text-primary hover:bg-bg-hover transition-colors"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M3 3L13 13M13 3L3 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>

        {/* 封面媒体区 */}
        <div
          className="relative w-full overflow-hidden"
          style={{ aspectRatio: project.mediaType === 'video' ? '16/9' : '21/9' }}
        >
          {/* 背景渐变 */}
          <div
            className="absolute inset-0"
            style={{
              background: `linear-gradient(135deg, rgba(${rgb}, 0.15) 0%, #12121a 60%)`,
            }}
          />
          {/* 网格纹理 */}
          <div
            className="absolute inset-0 opacity-[0.05]"
            style={{
              backgroundImage: `linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)`,
              backgroundSize: '40px 40px',
            }}
          />

          {project.mediaType === 'video' ? (
            /* 视频占位 */
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
              <div
                className="w-20 h-20 rounded-full flex items-center justify-center"
                style={{ background: `rgba(${rgb}, 0.15)`, border: `1px solid rgba(${rgb}, 0.4)` }}
              >
                <svg width="28" height="28" viewBox="0 0 28 28" fill="none" style={{ color }}>
                  <path d="M8 5.5L22.5 14L8 22.5V5.5Z" fill="currentColor" />
                </svg>
              </div>
              <div className="text-center">
                <p className="text-text-tertiary text-sm font-mono mb-1">VIDEO PLACEHOLDER</p>
                <p className="text-text-tertiary text-xs">此处将嵌入项目演示视频</p>
              </div>
            </div>
          ) : (
            /* 图片占位 */
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center"
                style={{ background: `rgba(${rgb}, 0.12)`, border: `1px solid rgba(${rgb}, 0.3)` }}
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" style={{ color }}>
                  <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" />
                  <circle cx="8.5" cy="9.5" r="1.5" fill="currentColor" />
                  <path d="M3 17L7.5 13L11 15.5L15 11L21 17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <div className="text-center">
                <p className="text-text-tertiary text-sm font-mono mb-1">IMAGE PLACEHOLDER</p>
                <p className="text-text-tertiary text-xs">此处将展示项目效果图</p>
              </div>
            </div>
          )}

          {/* 年份 */}
          {project.year && (
            <div className="absolute bottom-4 left-6">
              <span className="text-text-tertiary text-xs font-mono">{project.year}</span>
            </div>
          )}

          {/* 分类标签 */}
          <div className="absolute top-4 left-6">
            <span
              className="px-2.5 py-1 rounded-md text-xs font-medium"
              style={{ background: `rgba(${rgb}, 0.12)`, border: `1px solid rgba(${rgb}, 0.3)`, color }}
            >
              {categoryLabel[project.category] || project.category}
            </span>
          </div>
        </div>

        {/* 内容区 */}
        <div className="p-6 md:p-8">
          {/* 标题 */}
          <div className="mb-6">
            <h2 className="text-text-primary text-2xl md:text-3xl font-medium mb-2">{project.title}</h2>
            <p className="text-text-tertiary text-sm font-mono">{project.subtitle}</p>
          </div>

          {/* 分隔线 */}
          <div className="border-t border-border-primary mb-6" />

          {/* 两栏布局：描述 + 元信息 */}
          <div className="grid grid-cols-1 md:grid-cols-[1fr_200px] gap-8">
            {/* 左：描述 */}
            <div>
              <h3 className="text-text-accent text-sm font-medium mb-3">项目描述</h3>
              <p className="text-text-secondary text-base leading-relaxed">{project.description}</p>

              {/* 图文内容占位区 */}
              <div className="mt-6 space-y-3">
                <h3 className="text-text-accent text-sm font-medium mb-3">项目详情</h3>
                {[
                  { label: '设计背景', text: '该项目针对传统矿山作业中信息孤岛问题，通过数字化手段打通数据壁垒，实现全流程可视化管控。' },
                  { label: '核心挑战', text: '多源异构数据实时融合、大数据量下的渲染性能优化、以及针对非专业用户的交互简化。' },
                  { label: '解决方案', text: '采用分层渲染架构 + WebGL加速，结合用户调研构建面向操作员的简洁决策界面。' },
                ].map((item) => (
                  <div key={item.label} className="rounded-xl bg-bg-tertiary border border-border-primary p-4">
                    <h4 className="text-text-primary text-sm font-medium mb-2">{item.label}</h4>
                    <p className="text-text-secondary text-sm leading-relaxed">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* 右：元信息 */}
            <div className="space-y-6">
              <div>
                <h3 className="text-text-accent text-xs font-medium mb-3 uppercase tracking-wider">技术标签</h3>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-md text-xs font-mono text-text-secondary bg-bg-tertiary border border-border-primary"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-text-accent text-xs font-medium mb-3 uppercase tracking-wider">媒体类型</h3>
                <span
                  className="px-2.5 py-1 rounded-md text-xs font-mono"
                  style={{ background: `rgba(${rgb}, 0.12)`, border: `1px solid rgba(${rgb}, 0.3)`, color }}
                >
                  {project.mediaType === 'video' ? '视频演示' : '图文展示'}
                </span>
              </div>

              {project.year && (
                <div>
                  <h3 className="text-text-accent text-xs font-medium mb-3 uppercase tracking-wider">完成年份</h3>
                  <span className="text-text-primary text-sm font-mono">{project.year}</span>
                </div>
              )}

              <div>
                <h3 className="text-text-accent text-xs font-medium mb-3 uppercase tracking-wider">项目状态</h3>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-brand-green animate-pulse" />
                  <span className="text-text-secondary text-sm">已完成</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
