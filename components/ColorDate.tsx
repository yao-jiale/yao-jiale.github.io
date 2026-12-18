"use client";

export function formatDateCN(dateString: string) {
  if (!dateString) return '';
  const d = new Date(dateString);
  if (isNaN(d.getTime())) return dateString;
  const year = d.getFullYear();
  const month = d.getMonth() + 1;
  const day = d.getDate();
  return `${year}年${month}月${day}日`;
}

export default function ColorDate({ date, text, className }: { date?: string, text?: string, className?: string }) {
  const str = text !== undefined && text !== null && text !== '' ? text : formatDateCN(date || '');
  if (!str) return null;

  // 灰色、无彩色，不额外指定字体（继承页面正文字体）
  return <span className={`text-slate-400 ${className || ''}`}>{str}</span>;
}
