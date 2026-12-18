"use client";

import { useState, useEffect } from 'react';
import ColorDate from './ColorDate';

function generateCalendarMatrix(year: number, month: number, targetDay: number) {
  const firstDayOfMonth = new Date(year, month - 1, 1).getDay();
  const daysInMonth = new Date(year, month, 0).getDate();
  const startDay = firstDayOfMonth === 0 ? 6 : firstDayOfMonth - 1;
  const days = [];
  for (let i = 0; i < startDay; i++) { days.push(null); }
  for (let i = 1; i <= daysInMonth; i++) { days.push(i); }
  return { days, targetDay };
}

export default function TodayCalendar() {
  const [now, setNow] = useState(new Date());
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setNow(new Date());
    const timer = setInterval(() => {
      setNow(new Date()); // 每 60 秒刷新一次，日期随真实时间变化
    }, 60000);
    return () => clearInterval(timer);
  }, []);

  const dateObj = now || new Date();
  const yearStr = dateObj.getFullYear();
  const monthNum = dateObj.getMonth() + 1;
  const dayNum = dateObj.getDate();
  const { days: calendarDays } = generateCalendarMatrix(yearStr, monthNum, dayNum);
  const weekDays = ['一', '二', '三', '四', '五', '六', '日'];

  return (
    <div className="bg-white/60 dark:bg-slate-800/50 backdrop-blur-xl rounded-3xl p-6 border border-white/40 dark:border-white/10 shadow-xl">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-black text-slate-800 dark:text-white tracking-wider">
          <ColorDate text={`${yearStr}年${monthNum}月`} />
        </h3>
      </div>
      <div className="grid grid-cols-7 gap-1 mb-4 text-center">
        {weekDays.map(day => <div key={day} className="text-[10px] font-black text-slate-400 uppercase">{day}</div>)}
      </div>
      <div className="grid grid-cols-7 gap-y-3 gap-x-1 text-center">
        {calendarDays.map((day, index) => (
          <div key={index} className="flex justify-center items-center">
            {day ? (
              <div className={`w-8 h-8 flex items-center justify-center rounded-xl text-xs font-black transition-all duration-300
                ${day === dayNum ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-500/40 scale-110' : 'text-slate-600 dark:text-slate-400 hover:bg-white/50 dark:hover:bg-slate-700'}`}>
                {day === dayNum ? day : <ColorDate text={`${day}`} />}
              </div>
            ) : <div className="w-8 h-8"></div>}
          </div>
        ))}
      </div>
    </div>
  );
}
