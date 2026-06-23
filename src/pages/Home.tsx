import { useState } from 'react'
import { Link } from 'react-router-dom'
import AssetCard from '@/components/ui/AssetCard'
import SectionHeader from '@/components/ui/SectionHeader'
import ProjectModal from '@/components/ui/ProjectModal'
import MineParticles from '@/components/ui/MineParticles'
import projectsData from '@/data/projects.json'

type Project = typeof projectsData[0]

const PREVIEW_COUNT = 5

const skills = [
  { name: 'UI/UX 设计', level: 95, color: '#0a84ff' },
  { name: '数据可视化', level: 90, color: '#64d2ff' },
  { name: '数字孪生', level: 85, color: '#bf5af2' },
  { name: '大屏设计', level: 92, color: '#ffd60a' },
  { name: '三维可视化', level: 78, color: '#30d158' },
  { name: '移动端设计', level: 88, color: '#ff453a' },
]

const principles = [
  {
    title: '数据驱动',
    desc: '每一个设计决策都建立在真实数据与用户研究之上，而非直觉与假设。',
    color: '#0a84ff',
    iconPath: 'M11 2L13.5 7.5L19.5 8.5L15 13L16.5 19L11 16L5.5 19L7 13L2.5 8.5L8.5 7.5L11 2Z',
  },
  {
    title: '克制优先',
    desc: '去除一切不必要的元素，让信息层次自然浮现，而不是堆砌视觉噪音。',
    color: '#30d158',
    iconPath: 'M7 11H15M11 8V14',
  },
  {
    title: '工程思维',
    desc: '设计不止于视觉，懂得技术边界，才能做出真正可落地的产品方案。',
    color: '#bf5af2',
    iconPath: 'M8 11L10.5 13.5L14 9',
  },
  {
    title: '持续迭代',
    desc: '没有完美的第一版，只有在反馈中不断逼近理想形态的持续演进。',
    color: '#ffd60a',
    iconPath: 'M4 14L8 10L11 13L15 8L18 11',
  },
]

export default function Home() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const previewProjects = projectsData.slice(0, PREVIEW_COUNT)

  return (
    <div className="relative">
      {/* ─── 粒子背景层 ─── */}
      <MineParticles />

      {/* ─── Hero 第一屏 — 居中、苹果风格 ─── */}
      <section className="container-site relative z-10 pt-28 pb-24 md:pt-44 md:pb-36">
        <div className="text-center max-w-3xl mx-auto">
          {/* 状态徽章 */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-card-subtle mb-8 fade-in-up">
            <span className="w-2 h-2 rounded-full bg-brand-green animate-pulse" />
            <span className="text-text-tertiary text-[12px] font-mono">Digital Design Lab · 持续迭代中</span>
          </div>

          {/* 主标题 */}
          <h1 className="text-4xl md:text-7xl font-semibold tracking-tight leading-[1.1] mb-4 fade-in-up fade-in-up-delay-1">
            <span className="text-text-primary">Ctrl键也有烦恼</span>
          </h1>
          <p className="text-apple-gradient text-xl md:text-2xl font-medium tracking-tight mb-8 fade-in-up fade-in-up-delay-2">
            数字化设计实验室
          </p>

          <p className="text-text-secondary text-[17px] md:text-xl leading-relaxed mb-12 max-w-xl mx-auto fade-in-up fade-in-up-delay-3">
            用AI与设计，重构矿山的未来。探索数字孪生、三维可视化与智能设计的交叉地带。
          </p>

          <div className="flex flex-wrap gap-4 justify-center fade-in-up fade-in-up-delay-4">
            <Link to="/portfolio" className="btn-primary">
              查看项目资产
            </Link>
            <Link to="/about" className="btn-secondary">
              关于我
            </Link>
          </div>
        </div>

        {/* 数据统计 — 玻璃态卡片 */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-20 md:mt-28 max-w-3xl mx-auto">
          {[
            { value: '8+', label: '项目案例', color: '#0a84ff' },
            { value: '5年+', label: '行业经验', color: '#64d2ff' },
            { value: '10+', label: '合作企业', color: '#bf5af2' },
            { value: '100%', label: '交付率', color: '#30d158' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="glass-card-hover hover-glow inner-light-border p-5 text-center"
              style={{ '--glow-color': `rgba(${hexToRgbStr(stat.color)}, 0.10)` } as React.CSSProperties}
            >
              <div className="text-2xl md:text-3xl font-semibold font-mono tracking-tight mb-1" style={{ color: stat.color }}>
                {stat.value}
              </div>
              <div className="text-text-tertiary text-[13px]">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── 项目资产 — 居中 ─── */}
      <section className="container-site relative z-10 py-20">
        <div className="text-center mb-10">
          <SectionHeader
            title="项目资产"
            subtitle="传统作品集 — 矿山数字化、数字孪生、数据看板"
            tag="PORTFOLIO"
            tagColor="brand-blue"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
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
            className="group glass-card-hover hover-glow inner-light-border flex flex-col items-center justify-center min-h-[320px] cursor-pointer"
            style={{ '--glow-color': 'rgba(10, 132, 255, 0.10)' } as React.CSSProperties}
          >
            <div className="relative flex flex-col items-center gap-4 p-8 text-center">
              <div className="w-14 h-14 rounded-2xl glass-card-subtle flex items-center justify-center group-hover:scale-110 transition-transform duration-400">
                <svg width="22" height="22" viewBox="0 0 22 22" fill="none" className="text-brand-blue">
                  <path d="M11 4V18M4 11H18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </div>
              <div>
                <p className="text-text-primary font-medium text-base mb-1">查看全部项目</p>
                <p className="text-text-tertiary text-[13px]">
                  还有 {projectsData.length - PREVIEW_COUNT} 个项目等你探索
                </p>
              </div>
              <div className="flex items-center gap-1.5 text-brand-blue text-[14px] font-medium">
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
      <section className="container-site relative z-10 py-20">
        <div className="text-center mb-10">
          <SectionHeader
            title="设计理念"
            subtitle="驱动我思考与创作的核心原则"
            tag="PRINCIPLES"
            tagColor="brand-green"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl mx-auto">
          {principles.map((p) => (
            <div
              key={p.title}
              className="glass-card-hover hover-glow inner-light-border p-6 flex gap-4 group"
              style={{ '--glow-color': `rgba(${hexToRgbStr(p.color)}, 0.10)` } as React.CSSProperties}
            >
              <div
                className="flex-shrink-0 w-10 h-10 rounded-xl glass-card-subtle flex items-center justify-center group-hover:scale-110 transition-transform duration-300"
                style={{ color: p.color }}
              >
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                  <path d={p.iconPath} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <div>
                <h3 className="text-text-primary font-medium text-[15px] mb-1.5">{p.title}</h3>
                <p className="text-text-secondary text-[13px] leading-relaxed">{p.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── 技能矩阵 ─── */}
      <section className="container-site relative z-10 py-20">
        <div className="text-center mb-10">
          <SectionHeader
            title="技能矩阵"
            subtitle="专注领域的能力深度与覆盖"
            tag="SKILLS"
            tagColor="brand-purple"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-w-3xl mx-auto">
          {skills.map((skill) => (
            <div
              key={skill.name}
              className="glass-card-hover hover-glow inner-light-border p-5"
              style={{ '--glow-color': `rgba(${hexToRgbStr(skill.color)}, 0.08)` } as React.CSSProperties}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-text-primary text-[14px] font-medium">{skill.name}</span>
                <span className="text-text-tertiary text-[12px] font-mono" style={{ color: skill.color }}>
                  {skill.level}%
                </span>
              </div>
              <div className="h-1.5 rounded-full bg-bg-tertiary overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-1000"
                  style={{
                    width: `${skill.level}%`,
                    background: `linear-gradient(90deg, rgba(${hexToRgbStr(skill.color)}, 0.5), ${skill.color})`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="container-site relative z-10 py-24">
        <div className="text-center max-w-xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-card-subtle mb-6">
            <span className="w-2 h-2 rounded-full bg-brand-green animate-pulse" />
            <span className="text-text-tertiary text-[12px] font-mono">开放合作中</span>
          </div>

          <h2 className="text-text-primary text-2xl md:text-4xl font-semibold tracking-tight mb-4">
            一起探索数字化设计的未来
          </h2>
          <p className="text-text-secondary text-[17px] leading-relaxed mb-10">
            如果你对矿山数字化、数字孪生或 AI 辅助设计感兴趣，欢迎联系我。无论是项目合作、求职机会还是技术交流，都可以聊聊。
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a href="mailto:hello@digitallab.design" className="btn-primary">
              发送邮件
            </a>
            <Link to="/portfolio" className="btn-secondary">
              查看作品集
            </Link>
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

// 工具函数
function hexToRgbStr(hex: string): string {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
  return result
    ? `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}`
    : '10, 132, 255'
}
