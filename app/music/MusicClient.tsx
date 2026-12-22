"use client";

import Navbar from '../../components/Navbar';
import PageTransition from '../../components/PageTransition';
import { useMusic } from '../../components/MusicProvider';

const formatTime = (time: number) => {
  if (!time || isNaN(time)) return "00:00";
  const m = Math.floor(time / 60).toString().padStart(2, '0');
  const s = Math.floor(time % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
};

export default function MusicClient() {
  const {
    playlist, currentIndex, currentSong, isPlaying, progress, currentTime, duration,
    currentLyric, isLoading, volume, isMuted, playMode,
    togglePlay, nextSong, prevSong, handleSeek, playSong,
    setVolume, toggleMute, togglePlayMode
  } = useMusic();

  const lyrics = currentSong?.lyrics || [];
  let activeIndex = -1;
  for (let i = 0; i < lyrics.length; i++) {
    if (currentTime >= lyrics[i].time) activeIndex = i;
  }

  const modeLabel = playMode === 'loop' ? '列表循环' : (playMode === 'single' ? '单曲循环' : '随机播放');

  return (
    <div className="min-h-screen relative pb-10 flex flex-col">
      <Navbar />
      <PageTransition>
        <div className="w-full max-w-6xl mx-auto mt-24 md:mt-28 px-4 sm:px-6 md:px-10 relative z-10" style={{ minHeight: '70vh' }}>

          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-black text-slate-900 dark:text-white tracking-widest transition-colors duration-700">音乐馆</h1>
            <p className="text-slate-500 dark:text-slate-400 text-xs mt-2 tracking-[0.2em] font-mono">LOCAL ARCHIVE / 时间轴台词</p>
          </div>

          {isLoading ? (
            <div className="rounded-3xl bg-white/40 dark:bg-slate-800/50 border border-white/40 dark:border-white/10 p-10 text-center text-slate-500 font-bold tracking-widest">CONNECTING...</div>
          ) : (!currentSong || playlist.length === 0) ? (
            <div className="rounded-3xl bg-white/40 dark:bg-slate-800/50 border border-white/40 dark:border-white/10 p-10 text-center text-slate-500 font-bold tracking-widest">No Music Available</div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">

              {/* 左：播放器 */}
              <div className="lg:col-span-2 rounded-3xl bg-white/50 dark:bg-slate-800/60 backdrop-blur-xl border border-white/40 dark:border-white/10 shadow-xl p-6 flex flex-col transition-colors duration-700">
                <div className="w-40 h-40 mx-auto rounded-full border-[6px] border-white/60 dark:border-slate-700 shadow-xl overflow-hidden relative animate-[spin_8s_linear_infinite]"
                     style={{ animationPlayState: isPlaying ? 'running' : 'paused' }}>
                  <img src={currentSong.cover} alt="cover" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  <div className="absolute inset-0 bg-black/10" />
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-white/80 rounded-full border border-gray-300 shadow-inner" />
                </div>

                <div className="text-center mt-6">
                  <h2 className="text-xl font-black text-slate-900 dark:text-white truncate transition-colors duration-700">{currentSong.title}</h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{currentSong.artist}</p>
                </div>

                <div className="mt-6 flex items-center gap-3 text-[11px] font-mono text-slate-500 dark:text-slate-400">
                  <span className="w-10 text-right">{formatTime(currentTime)}</span>
                  <input type="range" min="0" max="100" value={progress} onChange={handleSeek}
                    className="flex-1 h-1.5 rounded-full appearance-none outline-none cursor-pointer bg-slate-300/60 dark:bg-slate-700"
                    style={{ background: `linear-gradient(to right, #818cf8 ${progress}%, rgba(148,163,184,0.4) ${progress}%)` }} />
                  <span className="w-10">{formatTime(duration)}</span>
                </div>

                <div className="mt-5 flex items-center justify-center gap-7">
                  <button onClick={prevSong} className="text-slate-600 dark:text-slate-300 hover:text-indigo-500 transition-colors" aria-label="上一首">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M6 6h2v12H6zm3.5 6l8.5 6V6z"/></svg>
                  </button>
                  <button onClick={togglePlay} className="w-14 h-14 bg-indigo-500 hover:bg-indigo-600 text-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-all" aria-label="播放/暂停">
                    {isPlaying ? <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>
                                : <svg className="w-6 h-6 ml-1" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>}
                  </button>
                  <button onClick={nextSong} className="text-slate-600 dark:text-slate-300 hover:text-indigo-500 transition-colors" aria-label="下一首">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z"/></svg>
                  </button>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-slate-300/40 dark:border-slate-600/40 pt-4">
                  <button onClick={togglePlayMode} className="text-[11px] font-black tracking-wider text-indigo-500 dark:text-indigo-400 bg-white/60 dark:bg-slate-900/40 px-2 py-1 rounded-md border border-white/50 dark:border-slate-600">
                    {modeLabel}
                  </button>
                  <div className="flex items-center gap-2">
                    <button onClick={toggleMute} className="text-slate-500 hover:text-indigo-500 transition-colors" aria-label="静音">
                      {isMuted ? <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3l2.5 2.5-1 1L15.5 13 13 15.5l-1-1 2.5-2.5L12 9.5l1-1 2.5 2.5L18 8.5l1 1-2.5 2.5z"/></svg>
                                : <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3a4.5 4.5 0 00-2.5-4.03v8.05A4.5 4.5 0 0016.5 12z"/></svg>}
                    </button>
                    <input type="range" min="0" max="1" step="0.01" value={isMuted ? 0 : volume}
                      onChange={(e) => setVolume(Number(e.target.value))}
                      className="w-20 h-1.5 rounded-full appearance-none outline-none cursor-pointer bg-slate-300/60 dark:bg-slate-700" />
                  </div>
                </div>
              </div>

              {/* 右：歌单 + 时间轴台词 */}
              <div className="lg:col-span-3 flex flex-col gap-6">
                <div className="rounded-3xl bg-white/50 dark:bg-slate-800/60 backdrop-blur-xl border border-white/40 dark:border-white/10 shadow-xl p-5 transition-colors duration-700">
                  <h3 className="text-xs font-black tracking-[0.2em] text-slate-500 dark:text-slate-400 uppercase mb-3">PLAYLIST / {playlist.length} TRACKS</h3>
                  <div className="flex flex-col gap-2">
                    {playlist.map((song: any, i: number) => (
                      <button key={song.id || i} onClick={() => playSong(i)}
                        className={`flex items-center gap-3 w-full p-2 rounded-xl text-left transition-colors ${i === currentIndex ? 'bg-indigo-500/15 border border-indigo-400/50' : 'hover:bg-white/60 dark:hover:bg-slate-700/60 border border-transparent'}`}>
                        <img src={song.cover} alt="cover" className="w-9 h-9 rounded-lg object-cover" referrerPolicy="no-referrer" />
                        <span className="flex-1 min-w-0">
                          <span className="block text-sm font-bold text-slate-900 dark:text-white truncate">{song.title}</span>
                          <span className="block text-[10px] text-slate-500 truncate">{song.artist}</span>
                        </span>
                        <span className="text-[10px] font-mono text-indigo-500 dark:text-indigo-400">{i === currentIndex && isPlaying ? 'PLAYING' : String(i + 1).padStart(2, '0')}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="rounded-3xl bg-slate-900/85 dark:bg-slate-950/90 backdrop-blur-xl border border-white/10 shadow-xl p-6 flex-1 min-h-[320px] flex flex-col">
                  <h3 className="text-xs font-black tracking-[0.2em] text-indigo-300/80 uppercase mb-4 border-b border-white/10 pb-2">LYRICS / 时间轴台词</h3>
                  <div className="text-center text-lg md:text-xl font-black text-white tracking-wider mb-5 drop-shadow-[0_0_10px_rgba(99,102,241,0.8)] min-h-[2rem]">
                    {currentLyric}
                  </div>
                  <div className="flex-1 overflow-y-auto custom-scrollbar max-h-[380px] text-center space-y-2">
                    {lyrics.map((l: any, i: number) => (
                      <p key={i} className={`text-xs leading-relaxed transition-all duration-300 ${i === activeIndex ? 'text-indigo-300 font-black scale-105' : 'text-slate-500'}`}>
                        {l.text}
                      </p>
                    ))}
                    {lyrics.length === 0 && <p className="text-slate-600 text-xs">♪ 纯享音乐 ♪</p>}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </PageTransition>
      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(129,140,248,0.5); border-radius: 4px; }
        input[type=range]::-webkit-slider-thumb { -webkit-appearance: none; appearance: none; width: 12px; height: 12px; border-radius: 50%; background: #6366f1; cursor: pointer; }
      `}</style>
    </div>
  );
}
