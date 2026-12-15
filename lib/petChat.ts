/** Both pets use the site's existing chat contract and model configuration. */
export async function requestPetReply(message: string): Promise<string> {
  try {
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message }),
    });
    if (!response.ok) throw new Error('Pet chat request failed');
    const data = await response.json();
    if (typeof data.reply !== 'string' || !data.reply.trim()) throw new Error('Empty pet chat reply');
    return data.reply;
  } catch {
    // 静态站点（GitHub Pages）没有 /api/chat，优雅降级而不是抛错
    return '这站是纯静态的，猫咪暂时连不上云端了喵～';
  }
}
