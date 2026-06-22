import AssetCard from '@/components/ui/AssetCard'
import SectionHeader from '@/components/ui/SectionHeader'
import aiData from '@/data/ai-assets.json'

export default function Lab() {
  return (
    <div>
      <section className="container-site py-16">
        <SectionHeader
          title="数字化实验室"
          subtitle="AI生成的矿山场景、数字孪生概念图、设计实验 — 探索AI与设计的交叉地带"
          tag="AI LAB"
          tagColor="brand-purple"
        />

        {/* Lab intro */}
        <div className="rounded-2xl bg-bg-secondary border border-border-accent p-8 md:p-12 mb-12 glow-purple">
          <div className="flex flex-col md:flex-row items-start gap-6">
            <div className="w-14 h-14 rounded-2xl bg-brand-purple/10 border border-brand-purple/30 flex items-center justify-center shrink-0">
              <span className="text-brand-purple font-mono text-lg font-medium">AI</span>
            </div>
            <div>
              <h3 className="text-text-primary text-xl font-medium mb-3">
                The Lab is where experiments happen
              </h3>
              <p className="text-text-secondary text-base leading-relaxed">
                这里是AI与设计的实验场。每一个AI生成的矿山场景、每一张数字孪生概念图，
                都是技术与审美的碰撞产物。不追求完美，追求可能。
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {aiData.map((item) => (
            <AssetCard key={item.id} {...item} />
          ))}
        </div>
      </section>

      {/* Three.js placeholder */}
      <section className="container-site py-16">
        <div className="rounded-2xl bg-bg-tertiary border border-border-primary p-8 md:p-12 text-center">
          <div className="w-14 h-14 rounded-2xl bg-brand-purple/10 border border-brand-purple/30 flex items-center justify-center mx-auto mb-4">
            <span className="text-brand-purple font-mono text-sm">3D</span>
          </div>
          <h3 className="text-text-primary text-xl font-medium mb-3">
            3D Interactive Experience
          </h3>
          <p className="text-text-secondary text-sm max-w-lg mx-auto">
            Three.js 3D交互体验即将上线 — 矿山地形粒子化、数字孪生概念模型、数据流可视化
          </p>
        </div>
      </section>
    </div>
  )
}
