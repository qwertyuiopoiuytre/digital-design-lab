type AssetCategory = 'project' | 'industry' | 'ai' | 'opensource'

interface AssetItem {
  id: string
  title: string
  subtitle: string
  description: string
  tags: string[]
  year?: number
  category: AssetCategory
  accentColor?: string
  mediaType?: 'image' | 'video'
  link: string
}

declare module '@/data/projects.json' {
  const value: AssetItem[]
  export default value
}
declare module '@/data/industry.json' {
  const value: AssetItem[]
  export default value
}
declare module '@/data/ai-assets.json' {
  const value: AssetItem[]
  export default value
}
declare module '@/data/opensource.json' {
  const value: AssetItem[]
  export default value
}
