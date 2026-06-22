import { Link } from 'react-router-dom'

interface AssetCardProps {
  id: string
  title: string
  subtitle: string
  description: string
  tags: string[]
  year?: number
  category: 'project' | 'industry' | 'ai' | 'opensource'
  link: string
}

const categoryConfig = {
  project: { color: 'brand-blue', bg: 'brand-blue/10', border: 'brand-blue/30' },
  industry: { color: 'brand-teal', bg: 'brand-teal/10', border: 'brand-teal/30' },
  ai: { color: 'brand-purple', bg: 'brand-purple/10', border: 'brand-purple/30' },
  opensource: { color: 'brand-amber', bg: 'brand-amber/10', border: 'brand-amber/30' },
}

export default function AssetCard({ title, subtitle, description, tags, year, category, link }: AssetCardProps) {
  const config = categoryConfig[category]

  return (
    <Link
      to={link}
      className="group block rounded-xl bg-bg-secondary border border-border-primary hover:border-border-secondary transition-all duration-300 overflow-hidden"
    >
      <div className="aspect-[16/10] bg-bg-tertiary relative overflow-hidden">
        <div className={`absolute inset-0 bg-${config.bg} flex items-center justify-center`}>
          <div className={`w-16 h-16 rounded-2xl bg-${config.bg} border border-${config.border} flex items-center justify-center`}>
            <span className={`text-${config.color} font-mono text-sm font-medium`}>
              {category === 'ai' ? 'AI' : category === 'project' ? 'PJ' : category === 'industry' ? 'IN' : 'OS'}
            </span>
          </div>
        </div>
        <div className="absolute top-4 right-4">
          <span className={`px-2.5 py-1 rounded-md bg-${config.bg} border border-${config.border} text-${config.color} text-xs font-medium`}>
            {category === 'ai' ? 'AI Asset' : category === 'project' ? 'Project' : category === 'industry' ? 'Industry' : 'Open Source'}
          </span>
        </div>
        {year && (
          <div className="absolute bottom-4 left-4">
            <span className="text-text-tertiary text-xs font-mono">{year}</span>
          </div>
        )}
      </div>

      <div className="p-6">
        <h3 className="text-text-primary font-medium text-base mb-1 group-hover:text-brand-blue transition-colors">
          {title}
        </h3>
        <p className="text-text-tertiary text-sm mb-3">{subtitle}</p>
        <p className="text-text-secondary text-sm line-clamp-2 leading-relaxed">{description}</p>
        <div className="flex flex-wrap gap-2 mt-4">
          {tags.map((tag) => (
            <span key={tag} className="px-2 py-0.5 rounded text-xs font-mono text-text-tertiary bg-bg-tertiary border border-border-primary">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </Link>
  )
}
