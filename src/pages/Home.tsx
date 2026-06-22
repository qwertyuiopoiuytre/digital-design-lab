import { Link } from 'react-router-dom'
import AssetCard from '@/components/ui/AssetCard'
import SectionHeader from '@/components/ui/SectionHeader'
import projectsData from '@/data/projects.json'
import industryData from '@/data/industry.json'
import aiData from '@/data/ai-assets.json'
import opensourceData from '@/data/opensource.json'

const assetSections = [
  {
    key: 'project',
    title: '项目资产',
    tag: 'PROJECT',
    tagColor: 'brand-blue',
    subtitle: '传统作品集 — 矿山数字化、数字孪生、数据看板',
    data: projectsData,
  },
  {
    key: 'industry',
    title: '行业资产',
    tag: 'INDUSTRY',
    tagColor: 'brand-teal',
    subtitle: '行业洞察与设计方法论 — 图文文档整理',
    data: industryData,
  },
  {
    key: 'ai',
    title: 'AI资产',
    tag: 'AI LAB',
    tagColor: 'brand-purple',
    subtitle: 'AI生成的矿山场景、数字孪生概念图、设计实验',
    data: aiData,
  },
  {
    key: 'opensource',
    title: '开源资产',
    tag: 'OPEN SOURCE',
    tagColor: 'brand-amber',
    subtitle: '开源工具链、可视化方案、主题模板',
    data: opensourceData,
  },
]

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="container-site pt-24 pb-20 md:pt-40 md:pb-32">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-bg-secondary border border-border-primary mb-8">
            <span className="w-2 h-2 rounded-full bg-brand-green animate-pulse" />
            <span className="text-text-tertiary text-xs font-mono">Digital Design Lab v0.1</span>
          </div>

          <h1 className="text-4xl md:text-6xl font-medium leading-tight mb-6">
            <span className="text-text-primary">数字化</span>
            <span className="text-gradient">设计实验室</span>
          </h1>

          <p className="text-text-secondary text-lg md:text-xl leading-relaxed mb-10 max-w-xl">
            用AI与设计，重构矿山的未来。探索数字孪生、三维可视化与智能设计的交叉地带。
          </p>

          <div className="flex flex-wrap gap-4">
            <Link
              to="/portfolio"
              className="px-6 py-3 rounded-xl bg-brand-blue text-white text-sm font-medium hover:bg-brand-blue/90 transition-colors"
            >
              View Portfolio
            </Link>
            <Link
              to="/lab"
              className="px-6 py-3 rounded-xl bg-bg-tertiary border border-border-secondary text-text-primary text-sm font-medium hover:bg-bg-hover transition-colors"
            >
              Enter Lab
            </Link>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16 md:mt-24">
          {[
            { value: '4+', label: '项目案例', color: 'brand-blue' },
            { value: '3+', label: '行业洞察', color: 'brand-teal' },
            { value: '4+', label: 'AI实验', color: 'brand-purple' },
            { value: '3+', label: '开源贡献', color: 'brand-amber' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="px-6 py-4 rounded-xl bg-bg-secondary border border-border-primary"
            >
              <div className={`text-${stat.color} text-2xl font-medium font-mono mb-1`}>
                {stat.value}
              </div>
              <div className="text-text-tertiary text-sm">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Asset Sections */}
      {assetSections.map((section) => (
        <section key={section.key} className="container-site py-16">
          <SectionHeader
            title={section.title}
            subtitle={section.subtitle}
            tag={section.tag}
            tagColor={section.tagColor}
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {section.data.map((item) => (
              <AssetCard key={item.id} {...item} />
            ))}
          </div>
        </section>
      ))}

      {/* CTA */}
      <section className="container-site py-20">
        <div className="rounded-2xl bg-bg-secondary border border-border-primary p-8 md:p-12 text-center">
          <h2 className="text-text-primary text-2xl md:text-3xl font-medium mb-4">
            一起探索数字化设计的未来
          </h2>
          <p className="text-text-secondary text-base max-w-lg mx-auto mb-8">
            如果你对矿山数字化、数字孪生或AI设计感兴趣，欢迎联系我。
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a
              href="mailto:hello@digitallab.design"
              className="px-6 py-3 rounded-xl bg-brand-blue text-white text-sm font-medium hover:bg-brand-blue/90 transition-colors"
            >
              Get in Touch
            </a>
            <Link
              to="/opensource"
              className="px-6 py-3 rounded-xl bg-bg-tertiary border border-border-secondary text-text-primary text-sm font-medium hover:bg-bg-hover transition-colors"
            >
              View Open Source
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
