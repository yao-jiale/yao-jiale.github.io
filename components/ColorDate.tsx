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

  return <span className={`font-serif ${className || ''}`}>{str}</span>;
}
