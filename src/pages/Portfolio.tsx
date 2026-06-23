import { useState } from 'react'
import AssetCard from '@/components/ui/AssetCard'
import ProjectModal from '@/components/ui/ProjectModal'
import SectionHeader from '@/components/ui/SectionHeader'
import projectsData from '@/data/projects.json'

type Project = typeof projectsData[0]

export default function Portfolio() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [filter, setFilter] = useState<'all' | 'image' | 'video'>('all')

  const filtered = filter === 'all'
    ? projectsData
    : projectsData.filter((p) => p.mediaType === filter)

  return (
    <section className="container-site py-16">
      <SectionHeader
        title="项目资产"
        subtitle="矿山数字化 · 数字孪生 · 数据看板 · IoT平台 · 大屏设计"
        tag="PORTFOLIO"
        tagColor="brand-blue"
      />

      {/* 过滤器 */}
      <div className="flex items-center gap-3 mb-8">
        {[
          { key: 'all', label: '全部', count: projectsData.length },
          { key: 'image', label: '图文', count: projectsData.filter(p => p.mediaType === 'image').length },
          { key: 'video', label: '视频', count: projectsData.filter(p => p.mediaType === 'video').length },
        ].map((f) => (
          <button
            key={f.key}
            onClick={() => setFilter(f.key as typeof filter)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-2 ${
              filter === f.key
                ? 'text-brand-blue bg-brand-blue/10 border border-brand-blue/30'
                : 'text-text-secondary bg-bg-secondary border border-border-primary hover:text-text-primary hover:bg-bg-hover'
            }`}
          >
            {f.label}
            <span className={`text-xs font-mono px-1.5 py-0.5 rounded ${
              filter === f.key ? 'bg-brand-blue/20 text-brand-blue' : 'bg-bg-tertiary text-text-tertiary'
            }`}>
              {f.count}
            </span>
          </button>
        ))}
      </div>

      {/* 项目网格 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filtered.map((item) => (
          <AssetCard
            key={item.id}
            {...item}
            onClick={() => setSelectedProject(item)}
          />
        ))}
      </div>

      {/* 项目数量提示 */}
      <div className="mt-10 text-center">
        <p className="text-text-tertiary text-sm font-mono">
          共 {filtered.length} 个项目 · 持续更新中
        </p>
      </div>

      {/* 弹窗 */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  )
}
