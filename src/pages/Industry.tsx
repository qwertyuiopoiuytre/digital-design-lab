import AssetCard from '@/components/ui/AssetCard'
import SectionHeader from '@/components/ui/SectionHeader'
import industryData from '@/data/industry.json'

export default function Industry() {
  return (
    <section className="container-site py-16">
      <SectionHeader
        title="行业资产"
        subtitle="行业洞察、设计方法论与图文文档整理 — 深度思考的沉淀"
        tag="INDUSTRY"
        tagColor="brand-teal"
      />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {industryData.map((item) => (
          <AssetCard key={item.id} {...item} />
        ))}
      </div>

      {/* Placeholder for future MDX content */}
      <div className="mt-16 rounded-xl bg-bg-secondary border border-border-primary p-8 text-center">
        <div className="w-12 h-12 rounded-xl bg-brand-teal/10 border border-brand-teal/30 flex items-center justify-center mx-auto mb-4">
          <span className="text-brand-teal font-mono text-sm">MDX</span>
        </div>
        <h3 className="text-text-primary font-medium mb-2">MDX Content Engine</h3>
        <p className="text-text-secondary text-sm">
          博客系统即将上线 — 支持MDX格式，可嵌入React组件的内容引擎
        </p>
      </div>
    </section>
  )
}
