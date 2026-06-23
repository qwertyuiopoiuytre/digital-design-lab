import SectionHeader from '@/components/ui/SectionHeader'

// 个人介绍数据
const profile = {
  name: 'Ctrl键也有烦恼',
  role: '数字化设计实验室 · 创始人',
  bio: '深耕矿山数字化领域 5 年，专注于将数字孪生、三维可视化、数据看板等前沿技术融入矿山行业的设计实践。从大屏设计到移动端巡检，从IoT管理到安全监测，用设计思维与工程能力，为矿山数字化提供可落地的解决方案。',
  philosophy: '相信好的设计不只是「好看」，而是能让复杂的数据变得可读、让危险的场景变得可控、让非专业用户也能高效操作。每一像素的背后，都有真实数据和用户故事的支撑。',
}

// 联系方式
const contacts = [
  { label: '邮箱', value: 'hello@digitallab.design', href: 'mailto:hello@digitallab.design', icon: 'M1 4.5L7 8.5L13 4.5M1 4.5V11.5H13V4.5' },
  { label: '电话', value: '+86 138-0013-8000', href: 'tel:+8613800138000', icon: 'M3 3.5H5.5L6.5 6.5L4.5 7.5C5.5 9.5 7.5 11.5 9.5 12.5L10.5 10.5L13.5 11.5V14C13.5 14 9 13.5 5.5 10C2 6.5 1.5 3.5 3 3.5Z' },
  { label: 'GitHub', value: 'github.com/digitallab', href: 'https://github.com', icon: 'M7 1C3.68 1 1 3.68 1 7C1 9.79 2.79 12.18 5.29 13.04C5.58 13.09 5.68 12.92 5.68 12.76V11.88C3.73 12.34 3.42 10.84 3.42 10.84C3.17 10.21 2.83 10.04 2.83 10.04C2.37 9.71 2.87 9.72 2.87 9.72C3.38 9.75 3.65 10.24 3.65 10.24C4.1 11.03 4.87 10.79 5.72 10.64C5.74 10.24 5.91 9.94 6.1 9.77C4.47 9.59 2.83 8.97 2.83 6.58C2.83 5.9 3.17 5.28 3.66 4.97C3.62 4.8 3.32 4.1 3.7 3.14C3.7 3.14 4.3 2.94 5.66 3.84C6.36 3.64 7.12 3.54 7.87 3.54C8.62 3.54 9.38 3.64 10.08 3.84C11.44 2.94 12.04 3.14 12.04 3.14C12.42 4.1 12.12 4.8 12.08 4.97C12.57 5.28 12.91 5.9 12.91 6.58C12.91 8.97 11.26 9.58 9.63 9.76C9.87 9.97 10.1 10.39 10.1 11.01V12.76C10.1 12.92 10.2 13.09 10.49 13.04C12.99 12.18 14.78 9.79 14.78 7C14.78 3.68 12.1 1 7 1Z' },
  { label: '微信', value: 'CtrlLab_Design', href: '#', icon: '' },
]

// 经验时间线
const timeline = [
  { year: '2024', title: '智慧矿山数字孪生平台', desc: '主导设计矿山数字孪生三维可视化与实时数据看板系统' },
  { year: '2023', title: '矿山安全监测系统', desc: '设计气体检测、位移监测、人员定位的零延迟预警界面' },
  { year: '2023', title: '采矿设备IoT管理平台', desc: '全端适配（大屏/PC/移动）的设备远程监控与预测维护' },
  { year: '2022', title: '矿山综合管控中心', desc: '大型露天矿四大模块整合的管控中心大屏设计' },
  { year: '2022', title: '移动巡检App', desc: '面向矿山巡检人员的移动端原生App，支持离线作业与AR标注' },
]

export default function About() {
  return (
    <div>
      {/* 个人介绍区 */}
      <section className="container-site py-24 md:py-36">
        <div className="text-center max-w-2xl mx-auto">
          {/* 头像占位 */}
          <div className="w-24 h-24 rounded-full glass-card-hover inner-light-border mx-auto mb-8 flex items-center justify-center">
            <span className="text-brand-blue font-mono text-lg font-bold">Ctrl</span>
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-card-subtle mb-6 fade-in-up">
            <span className="w-2 h-2 rounded-full bg-brand-green animate-pulse" />
            <span className="text-text-tertiary text-[12px] font-mono">Open for Collaboration</span>
          </div>

          <h1 className="text-3xl md:text-5xl font-semibold tracking-tight mb-2 fade-in-up fade-in-up-delay-1">
            <span className="text-text-primary">{profile.name}</span>
          </h1>
          <p className="text-text-secondary text-lg md:text-xl mb-8 fade-in-up fade-in-up-delay-2">
            {profile.role}
          </p>

          <p className="text-text-secondary text-base leading-relaxed mb-6 fade-in-up fade-in-up-delay-3">
            {profile.bio}
          </p>
          <p className="text-text-tertiary text-[15px] leading-relaxed fade-in-up fade-in-up-delay-4">
            {profile.philosophy}
          </p>
        </div>
      </section>

      {/* 联系方式 */}
      <section className="container-site py-16">
        <SectionHeader
          title="联系方式"
          subtitle="随时欢迎交流与合作"
          tag="CONTACT"
          tagColor="brand-cyan"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl mx-auto">
          {contacts.map((c) => (
            <a
              key={c.label}
              href={c.href}
              className="glass-card-hover hover-glow inner-light-border p-5 flex items-center gap-4 group"
              style={{ '--glow-color': 'rgba(10, 132, 255, 0.12)' } as React.CSSProperties}
            >
              <div className="w-10 h-10 rounded-xl glass-card-subtle flex items-center justify-center text-brand-blue group-hover:scale-110 transition-transform duration-300">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                  <path d={c.icon} stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <div>
                <p className="text-text-tertiary text-[12px] mb-0.5">{c.label}</p>
                <p className="text-text-primary text-[14px] font-medium">{c.value}</p>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* 经验时间线 */}
      <section className="container-site py-16">
        <SectionHeader
          title="经验轨迹"
          subtitle="从过去到现在，持续迭代中"
          tag="JOURNEY"
          tagColor="brand-purple"
        />

        <div className="max-w-xl mx-auto space-y-0">
          {timeline.map((t, i) => (
            <div key={t.year + t.title} className="flex gap-6 group">
              {/* 时间线轴 */}
              <div className="flex flex-col items-center">
                <div className="w-3 h-3 rounded-full glass-card-subtle border border-brand-blue/40 group-hover:border-brand-blue group-hover:bg-brand-blue/20 transition-all duration-300" />
                {i < timeline.length - 1 && (
                  <div className="w-px h-full bg-border-primary" />
                )}
              </div>
              {/* 内容 */}
              <div className="glass-card-hover hover-glow inner-light-border p-5 mb-4 flex-1" style={{ '--glow-color': 'rgba(191, 90, 242, 0.10)' } as React.CSSProperties}>
                <span className="text-brand-purple text-[12px] font-mono font-semibold mb-1 block">{t.year}</span>
                <h3 className="text-text-primary text-[15px] font-medium mb-1">{t.title}</h3>
                <p className="text-text-secondary text-[13px] leading-relaxed">{t.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
