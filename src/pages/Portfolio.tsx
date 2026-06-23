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
    <div className="relative">
      <section className="container-site py-20">
        <div className="text-center mb-10">
          <SectionHeader
            title="项目资产"
            subtitle="矿山数字化 · 数字孪生 · 数据看板 · IoT平台 · 大屏设计"
            tag="PORTFOLIO"
            tagColor="brand-blue"
          />
        </div>

        {/* 过滤器 — 苹果风格胶囊 */}
        <div className="flex items-center gap-1 mb-8 justify-center">
          <div className="glass-card-subtle px-1.5 py-1 rounded-full inline-flex items-center gap-0.5">
            {[
              { key: 'all', label: '全部', count: projectsData.length },
              { key: 'image', label: '图文', count: projectsData.filter(p => p.mediaType === 'image').length },
              { key: 'video', label: '视频', count: projectsData.filter(p => p.mediaType === 'video').length },
            ].map((f) => (
              <button
                key={f.key}
                onClick={() => setFilter(f.key as typeof filter)}
                className={`px-4 py-1.5 rounded-full text-[13px] font-medium transition-all duration-300 flex items-center gap-1.5 ${
                  filter === f.key
                    ? 'text-brand-blue bg-brand-blue/10'
                    : 'text-text-secondary hover:text-text-primary'
                }`}
              >
                {f.label}
                <span className={`text-[11px] font-mono ${
                  filter === f.key ? 'text-brand-blue' : 'text-text-tertiary'
                }`}>
                  {f.count}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* 项目网格 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filtered.map((item) => (
            <AssetCard
              key={item.id}
              {...item}
              onClick={() => setSelectedProject(item)}
            />
          ))}
        </div>

        <div className="mt-10 text-center">
          <p className="text-text-tertiary text-[13px] font-mono">
            共 {filtered.length} 个项目 · 持续更新中
          </p>
        </div>
      </section>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  )
}
