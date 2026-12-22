// 🌟 从 Markdown 正文生成列表预览摘要
// 归档 / 搜索 / 轮播的「预览前两行」不再依赖 frontmatter description，
// 这样正文改动后预览文字自动同步，不会出现「点进去是新正文、预览还是旧版文字」。
export function makeSummary(content: string, fallback: string = '', maxLen: number = 110): string {
  const text = (content || '')
    .split(/\r?\n/)
    .map(line => line.trim())
    .filter(line => line && !line.startsWith('#') && !line.startsWith('---') && !line.startsWith('>') && !line.startsWith('!['))
    .join('')
    .replace(/[*_`~\[\]()]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  if (!text) return fallback;
  return text.length > maxLen ? text.substring(0, maxLen) + '…' : text;
}
