"use client";

const DATE_COLORS = ['#e98bb0', '#7fb2ff', '#6fd0a8', '#f7a966', '#b08cff', '#5cc6cc', '#ff9288', '#dcc16a', '#93b8ff', '#93cf75'];

export function formatDateCN(dateString: string) {
  if (!dateString) return '';
  const d = new Date(dateString);
  if (isNaN(d.getTime())) return dateString;
  const year = d.getFullYear();
  const month = d.getMonth() + 1;
  const day = d.getDate();
  const hours = d.getHours();
  const mins = d.getMinutes();
  if (hours === 0 && mins === 0) return `${year}年${month}月${day}日`;
  return `${year}年${month}月${day}日 早上${hours}点`;
}

export default function ColorDate({ date, text, className }: { date?: string, text?: string, className?: string }) {
  const str = text !== undefined && text !== null && text !== '' ? text : formatDateCN(date || '');
  if (!str) return null;

  let digitIndex = 0;
  const nodes = str.split('').map((ch: string, idx: number) => {
    if (ch >= '0' && ch <= '9') {
      const color = DATE_COLORS[digitIndex % DATE_COLORS.length];
      digitIndex++;
      return <span key={idx} style={{ color }}>{ch}</span>;
    }
    return <span key={idx}>{ch}</span>;
  });

  return <span className={`font-serif ${className || ''}`}>{nodes}</span>;
}
