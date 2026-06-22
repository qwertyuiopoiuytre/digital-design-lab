import AssetCard from '@/components/ui/AssetCard'
import SectionHeader from '@/components/ui/SectionHeader'
import projectsData from '@/data/projects.json'

export default function Portfolio() {
  return (
    <section className="container-site py-16">
      <SectionHeader
        title="项目资产"
        subtitle="传统作品集 — 矿山数字化、数字孪生、数据看板、IoT平台"
        tag="PORTFOLIO"
        tagColor="brand-blue"
      />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {projectsData.map((item) => (
          <AssetCard key={item.id} {...item} />
        ))}
      </div>
    </section>
  )
}
