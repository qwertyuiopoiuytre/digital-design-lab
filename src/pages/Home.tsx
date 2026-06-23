import { useState } from 'react'
import { Link } from 'react-router-dom'
import AssetCard from '@/components/ui/AssetCard'
import SectionHeader from '@/components/ui/SectionHeader'
import ProjectModal from '@/components/ui/ProjectModal'
import projectsData from '@/data/projects.json'

type Project = typeof projectsData[0]

// 首页只展示5个，第6个是"查看更多"
const PREVIEW_COUNT = 5

// 技能矩阵数据
const skills = [
  { name: 'UI/UX 设计', level: 95, color: '#6c8cff' },
  { name: '数据可视化', level: 90, color: '#2dd4bf' },
  { name: '数字孪生', level: 85, color: '#8b5cf6' },
  { name: '大屏设计', level: 92, color: '#f0b429' },
  { name: '三维可视化', level: 78, color: '#34d399' },
  { name: '移动端设计', level: 88, color: '#ff6b6b' },
]

// 设计理念数据
const principles = [
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <path d="M11 2L13.5 7.5L19.5 8.5L15 13L16.5 19L11 16L5.5 19L7 13L2.5 8.5L8.5 7.5L11 2Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
    ),
    title: '数据驱动',
    desc: '每一个设计决策都建立在真实数据与用户研究之上，而非直觉与假设。',
    color: '#6c8cff',
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <rect x="2" y="6" width="18" height="10" rx="2" stroke="currentColor" strokeWidth="1.5" />
        <path d="M7 11H15M11 8V14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    title: '克制优先',
    desc: '去除一切不必要的元素，让信息层次自然浮现，而不是堆砌视觉噪音。',
    color: '#2dd4bf',
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <circle cx="11" cy="11" r="9" stroke="currentColor" strokeWidth="1.5" />
        <path d="M8 11L10.5 13.5L14 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: '工程思维',
    desc: '设计不止于视觉，懂得技术边界，才能做出真正可落地的产品方案。',
    color: '#8b5cf6',
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <path d="M4 14L8 10L11 13L15 8L18 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M2 17H20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    title: '持续迭代',
    desc: '没有完美的第一版，只有在反馈中不断逼近理想形态的持续演进。',
    color: '#f0b429',
  },
]

export default function Home() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  const previewProjects = projectsData.slice(0, PREVIEW_COUNT)

  return (
    <div>
      {/* ─── Hero ─── */}
      <section className="container-site pt-24 pb-20 md:pt-40 md:pb-32">
        <div className="max-w-3xl">
          {/* 状态徽章 */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-bg-secondary border border-border-primary mb-8">
            <span className="w-2 h-2 rounded-full bg-brand-green animate-pulse" />
            <span className="text-text-tertiary text-xs font-mono">Digital Design Lab · 持续迭代中</span>
          </div>

          {/* 主标题 */}
          <h1 className="text-4xl md:text-6xl font-medium leading-tight mb-6">
            <span className="text-text-primary">Ctrl键也有烦恼</span>
            <br />
            <span className="text-gradient text-3xl md:text-4xl font-light">数字化设计实验室</span>
          </h1>

          <p className="text-text-secondary text-lg md:text-xl leading-relaxed mb-10 max-w-xl">
            用AI与设计，重构矿山的未来。探索数字孪生、三维可视化与智能设计的交叉地带。
          </p>

          <div className="flex flex-wrap gap-4">
            <Link
              to="/portfolio"
              className="px-6 py-3 rounded-xl bg-brand-blue text-white text-sm font-medium hover:bg-brand-blue/90 transition-colors"
            >
              查看项目资产
            </Link>
            <a
              href="mailto:hello@digitallab.design"
              className="px-6 py-3 rounded-xl bg-bg-tertiary border border-border-secondary text-text-primary text-sm font-medium hover:bg-bg-hover transition-colors"
            >
              联系我
            </a>
          </div>
        </div>

        {/* 数据统计 */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16 md:mt-24">
          {[
            { value: '8+', label: '项目案例', color: '#6c8cff' },
            { value: '5年+', label: '行业经验', color: '#2dd4bf' },
            { value: '10+', label: '合作企业', color: '#8b5cf6' },
            { value: '100%', label: '交付率', color: '#34d399' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="px-6 py-4 rounded-xl bg-bg-secondary border border-border-primary"
            >
              <div className="text-2xl font-medium font-mono mb-1" style={{ color: stat.color }}>
                {stat.value}
              </div>
              <div className="text-text-tertiary text-sm">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── 项目资产 ─── */}
      <section className="container-site py-16">
        <SectionHeader
          title="项目资产"
          subtitle="传统作品集 — 矿山数字化、数字孪生、数据看板"
          tag="PORTFOLIO"
          tagColor="brand-blue"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {/* 前5个项目卡片 */}
          {previewProjects.map((item) => (
            <AssetCard
              key={item.id}
              {...item}
              onClick={() => setSelectedProject(item)}
            />
          ))}

          {/* 第六个：查看更多 */}
          <Link
            to="/portfolio"
            className="group relative rounded-xl bg-bg-secondary border border-border-primary hover:border-brand-blue/40 transition-all duration-300 overflow-hidden flex flex-col items-center justify-center min-h-[280px] cursor-pointer"
          >
            {/* 微光背景 */}
            <div className="absolute inset-0 bg-gradient-to-br from-brand-blue/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            <div className="relative flex flex-col items-center gap-4 p-8 text-center">
              {/* 图标 */}
              <div className="w-14 h-14 rounded-2xl bg-brand-blue/10 border border-brand-blue/30 flex items-center justify-center group-hover:bg-brand-blue/20 transition-colors duration-300">
                <svg width="22" height="22" viewBox="0 0 22 22" fill="none" className="text-brand-blue">
                  <path d="M11 4V18M4 11H18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </div>

              <div>
                <p className="text-text-primary font-medium text-base mb-1 group-hover:text-brand-blue transition-colors">
                  查看全部项目
                </p>
                <p className="text-text-tertiary text-sm">
                  还有 {projectsData.length - PREVIEW_COUNT} 个项目等你探索
                </p>
              </div>

              {/* 箭头 */}
              <div className="flex items-center gap-1.5 text-brand-blue text-sm font-medium">
                <span>进入资产库</span>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="group-hover:translate-x-1 transition-transform duration-200">
                  <path d="M2 7H12M8 3L12 7L8 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* ─── 设计理念 ─── */}
      <section className="container-site py-16">
        <SectionHeader
          title="设计理念"
          subtitle="驱动我思考与创作的核心原则"
          tag="PRINCIPLES"
          tagColor="brand-teal"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {principles.map((p) => {
            const hex = p.color
            const hexToRgb = (h: string) => {
              const r = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(h)
              return r ? `${parseInt(r[1], 16)}, ${parseInt(r[2], 16)}, ${parseInt(r[3], 16)}` : '108,140,255'
            }
            const rgb = hexToRgb(hex)
            return (
              <div
                key={p.title}
                className="group rounded-xl bg-bg-secondary border border-border-primary hover:border-border-secondary transition-all duration-300 p-6 flex gap-5"
              >
                {/* 图标 */}
                <div
                  className="flex-shrink-0 w-11 h-11 rounded-xl flex items-center justify-center transition-colors duration-300"
                  style={{
                    background: `rgba(${rgb}, 0.1)`,
                    border: `1px solid rgba(${rgb}, 0.25)`,
                    color: p.color,
                  }}
                >
                  {p.icon}
                </div>
                {/* 文字 */}
                <div>
                  <h3 className="text-text-primary font-medium text-base mb-2">{p.title}</h3>
                  <p className="text-text-secondary text-sm leading-relaxed">{p.desc}</p>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* ─── 技能矩阵 ─── */}
      <section className="container-site py-16">
        <SectionHeader
          title="技能矩阵"
          subtitle="专注领域的能力深度与覆盖"
          tag="SKILLS"
          tagColor="brand-purple"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {skills.map((skill) => {
            const hex = skill.color
            const hexToRgb = (h: string) => {
              const r = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(h)
              return r ? `${parseInt(r[1], 16)}, ${parseInt(r[2], 16)}, ${parseInt(r[3], 16)}` : '108,140,255'
            }
            const rgb = hexToRgb(hex)
            return (
              <div
                key={skill.name}
                className="rounded-xl bg-bg-secondary border border-border-primary p-5"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-text-primary text-sm font-medium">{skill.name}</span>
                  <span className="text-text-tertiary text-xs font-mono" style={{ color: skill.color }}>
                    {skill.level}%
                  </span>
                </div>
                <div className="h-1.5 bg-bg-tertiary rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-1000"
                    style={{
                      width: `${skill.level}%`,
                      background: `linear-gradient(90deg, rgba(${rgb}, 0.6), ${skill.color})`,
                    }}
                  />
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="container-site py-20">
        <div
          className="relative rounded-2xl border border-border-primary p-8 md:p-12 text-center overflow-hidden"
          style={{ background: 'linear-gradient(135deg, #12121a 0%, #1a1a26 100%)' }}
        >
          {/* 背景装饰 */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-48 bg-brand-blue/5 rounded-full blur-3xl pointer-events-none" />

          <div className="relative">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-bg-tertiary border border-border-primary mb-6">
              <span className="w-2 h-2 rounded-full bg-brand-green animate-pulse" />
              <span className="text-text-tertiary text-xs font-mono">开放合作中</span>
            </div>

            <h2 className="text-text-primary text-2xl md:text-3xl font-medium mb-4">
              一起探索数字化设计的未来
            </h2>
            <p className="text-text-secondary text-base max-w-lg mx-auto mb-8">
              如果你对矿山数字化、数字孪生或 AI 辅助设计感兴趣，欢迎联系我。无论是项目合作、求职机会还是技术交流，都可以聊聊。
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <a
                href="mailto:hello@digitallab.design"
                className="px-6 py-3 rounded-xl bg-brand-blue text-white text-sm font-medium hover:bg-brand-blue/90 transition-colors"
              >
                发送邮件
              </a>
              <Link
                to="/portfolio"
                className="px-6 py-3 rounded-xl bg-bg-elevated border border-border-secondary text-text-primary text-sm font-medium hover:bg-bg-hover transition-colors"
              >
                查看作品集
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 项目弹窗 */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  )
}
