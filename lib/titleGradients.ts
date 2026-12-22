// 🌟 三篇文章标题的统一渐变样式，按 slug 取值
// 列表 / 搜索 / 相关推荐 / 详情页 / 首页轮播共用，避免各处重复定义导致不一致
const gradients: Record<string, any> = {
  '2222': {
    backgroundImage: 'linear-gradient(90deg, #4ade80 0%, #16a34a 50%, #14532d 100%)',
    WebkitBackgroundClip: 'text',
    backgroundClip: 'text',
    color: 'transparent',
  },
  'long-test-article': {
    backgroundImage: 'linear-gradient(90deg, #38bdf8 0%, #22d3ee 50%, #34d399 100%)',
    WebkitBackgroundClip: 'text',
    backgroundClip: 'text',
    color: 'transparent',
  },
  'first': {
    backgroundImage: 'linear-gradient(180deg, #fffbeb 0%, #fbbf24 15%, #f97316 55%, #b91c1c 100%)',
    WebkitBackgroundClip: 'text',
    backgroundClip: 'text',
    color: 'transparent',
    filter: 'drop-shadow(0 0 14px rgba(249,115,22,0.6))',
  },
};

export function getTitleStyle(slug: string): any {
  return gradients[slug];
}
