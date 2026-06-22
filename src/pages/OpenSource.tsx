import AssetCard from '@/components/ui/AssetCard'
import SectionHeader from '@/components/ui/SectionHeader'
import opensourceData from '@/data/opensource.json'

export default function OpenSource() {
  return (
    <div>
      <section className="container-site py-16">
        <SectionHeader
          title="开源资产"
          subtitle="开源工具链、可视化方案、主题模板 — 开源影响力的积累"
          tag="OPEN SOURCE"
          tagColor="brand-amber"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {opensourceData.map((item) => (
            <AssetCard key={item.id} {...item} />
          ))}
        </div>
      </section>

      {/* GitHub Stats Placeholder */}
      <section className="container-site py-16">
        <div className="rounded-2xl bg-bg-secondary border border-border-primary p-8 md:p-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <h3 className="text-text-primary text-xl font-medium mb-3">GitHub Activity</h3>
              <p className="text-text-secondary text-sm">
                GitHub Stats 与开源项目贡献将在此展示
              </p>
            </div>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-xl bg-brand-amber/10 border border-brand-amber/30 text-brand-amber text-sm font-medium hover:bg-brand-amber/20 transition-colors"
            >
              View on GitHub
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
