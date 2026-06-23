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

function hexToRgb(hex: string): string {
  const r = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
  return r ? `${parseInt(r[1], 16)}, ${parseInt(r[2], 16)}, ${parseInt(r[3], 16)}` : '10, 132, 255'
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handler)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handler)
      document.body.style.overflow = ''
    }
  }, [project, onClose])

  if (!project) return null

  const color = project.accentColor || '#0a84ff'
  const rgb = hexToRgb(color)

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8"
      onClick={onClose}
    >
      {/* 遮罩 — 深色毛玻璃 */}
      <div className="absolute inset-0 bg-bg-primary/85 backdrop-blur-md" />

      {/* 弹窗 — 玻璃态 */}
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto glass-card inner-light-border"
        onClick={(e) => e.stopPropagation()}
      >
        {/* 关闭按钮 */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full glass-card-subtle flex items-center justify-center text-text-secondary hover:text-text-primary hover:bg-bg-hover transition-all duration-300"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M3 3L11 11M11 3L3 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>

        {/* 封面 */}
        <div
          className="relative w-full overflow-hidden"
          style={{ aspectRatio: project.mediaType === 'video' ? '16/9' : '21/9', background: `rgba(${rgb}, 0.04)` }}
        >
          <div
            className="absolute inset-0"
            style={{
              background: `radial-gradient(ellipse at 30% 40%, rgba(${rgb}, 0.20) 0%, transparent 65%)`,
            }}
          />
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: `linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)`,
              backgroundSize: '40px 40px',
            }}
          />

          {project.mediaType === 'video' ? (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center backdrop-blur-xl"
                style={{ background: `rgba(${rgb}, 0.15)`, border: `1px solid rgba(${rgb}, 0.35)`, boxShadow: `0 0 30px rgba(${rgb}, 0.10)` }}
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" style={{ color }}>
                  <path d="M7 5L20 12L7 19V5Z" fill="currentColor" />
                </svg>
              </div>
              <div className="text-center">
                <p className="text-text-tertiary text-[13px] font-mono mb-0.5">VIDEO PLACEHOLDER</p>
                <p className="text-text-tertiary text-[11px]">此处将嵌入项目演示视频</p>
              </div>
            </div>
          ) : (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center backdrop-blur-xl"
                style={{ background: `rgba(${rgb}, 0.10)`, border: `1px solid rgba(${rgb}, 0.25)` }}
              >
                <svg width="22" height="22" viewBox="0 0 22 22" fill="none" style={{ color }}>
                  <rect x="3" y="5" width="16" height="12" rx="2" stroke="currentColor" strokeWidth="1.3" />
                  <circle cx="7.5" cy="8.5" r="1.2" fill="currentColor" />
                  <path d="M3 15L7 11.5L9.5 13L13 9L19 15" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <div className="text-center">
                <p className="text-text-tertiary text-[13px] font-mono mb-0.5">IMAGE PLACEHOLDER</p>
                <p className="text-text-tertiary text-[11px]">此处将展示项目效果图</p>
              </div>
            </div>
          )}

          {project.year && (
            <div className="absolute bottom-4 left-5">
              <span className="text-text-tertiary text-[11px] font-mono">{project.year}</span>
            </div>
          )}

          <div className="absolute top-4 left-5">
            <span
              className="px-2.5 py-1 rounded-md text-[11px] font-medium backdrop-blur-xl"
              style={{ background: `rgba(${rgb}, 0.10)`, border: `1px solid rgba(${rgb}, 0.25)`, color }}
            >
              {categoryLabel[project.category] || project.category}
            </span>
          </div>
        </div>

        {/* 内容区 */}
        <div className="p-6 md:p-8">
          <div className="mb-5">
            <h2 className="text-text-primary text-xl md:text-2xl font-semibold tracking-tight mb-1">{project.title}</h2>
            <p className="text-text-tertiary text-[13px] font-mono">{project.subtitle}</p>
          </div>

          <div className="h-px bg-border-primary mb-5" />

          <div className="grid grid-cols-1 md:grid-cols-[1fr_180px] gap-6">
            <div>
              <h3 className="text-text-accent text-[13px] font-medium mb-2">项目描述</h3>
              <p className="text-text-secondary text-[15px] leading-relaxed">{project.description}</p>

              <div className="mt-5 space-y-2.5">
                <h3 className="text-text-accent text-[13px] font-medium mb-2">项目详情</h3>
                {[
                  { label: '设计背景', text: '针对传统矿山作业中信息孤岛问题，通过数字化手段打通数据壁垒，实现全流程可视化管控。' },
                  { label: '核心挑战', text: '多源异构数据实时融合、大数据量下的渲染性能优化、针对非专业用户的交互简化。' },
                  { label: '解决方案', text: '分层渲染架构 + WebGL加速，结合用户调研构建面向操作员的简洁决策界面。' },
                ].map((item) => (
                  <div key={item.label} className="glass-card-subtle p-4 rounded-xl">
                    <h4 className="text-text-primary text-[13px] font-medium mb-1.5">{item.label}</h4>
                    <p className="text-text-secondary text-[13px] leading-relaxed">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-5">
              <div>
                <h3 className="text-text-accent text-[11px] font-semibold mb-2 uppercase tracking-wider">技术标签</h3>
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span key={tag} className="px-2 py-0.5 rounded-md text-[11px] font-mono text-text-secondary bg-bg-tertiary">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-text-accent text-[11px] font-semibold mb-2 uppercase tracking-wider">媒体类型</h3>
                <span
                  className="px-2.5 py-1 rounded-md text-[11px] font-mono"
                  style={{ background: `rgba(${rgb}, 0.10)`, border: `1px solid rgba(${rgb}, 0.25)`, color }}
                >
                  {project.mediaType === 'video' ? '视频演示' : '图文展示'}
                </span>
              </div>

              {project.year && (
                <div>
                  <h3 className="text-text-accent text-[11px] font-semibold mb-2 uppercase tracking-wider">完成年份</h3>
                  <span className="text-text-primary text-[13px] font-mono">{project.year}</span>
                </div>
              )}

              <div>
                <h3 className="text-text-accent text-[11px] font-semibold mb-2 uppercase tracking-wider">项目状态</h3>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-brand-green animate-pulse" />
                  <span className="text-text-secondary text-[13px]">已完成</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
