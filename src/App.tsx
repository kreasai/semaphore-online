/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Info, Grid, User, Type, Play, Square, Settings, X } from 'lucide-react';
import FlagCharacter, { SkinType } from './components/FlagCharacter';
import { SEMAPHORE_ANGLES } from './lib/semaphore';

export default function App() {
  const [activeLetter, setActiveLetter] = useState('A');
  const [viewMode, setViewMode] = useState<'single' | 'all' | 'word'>('single');
  const alphabet = Object.keys(SEMAPHORE_ANGLES);

  // State untuk mode Ketik Pesan
  const [inputWord, setInputWord] = useState('');
  const [playingIndex, setPlayingIndex] = useState(-1);
  const [isPlaying, setIsPlaying] = useState(false);
  
  // State untuk Settings (Skin)
  const [skin, setSkin] = useState<SkinType>('pramuka');
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  
  // State untuk About
  const [isAboutOpen, setIsAboutOpen] = useState(false);

  useEffect(() => {
    let timeout: NodeJS.Timeout;
    if (isPlaying && inputWord.length > 0) {
      if (playingIndex < inputWord.length) {
        timeout = setTimeout(() => {
          setPlayingIndex(prev => prev + 1);
        }, 1200); // 1.2 detik per huruf
      } else {
        setIsPlaying(false);
        setPlayingIndex(-1);
      }
    }
    return () => clearTimeout(timeout);
  }, [isPlaying, playingIndex, inputWord]);

  const getCurrentWordAngles = () => {
    if (playingIndex < 0 || playingIndex >= inputWord.length) return [0, 0]; // Posisi istirahat
    const char = inputWord[playingIndex].toUpperCase();
    return SEMAPHORE_ANGLES[char] || [0, 0]; // Spasi atau karakter tidak valid = istirahat
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-400 via-blue-500 to-indigo-600 flex flex-col font-sans text-slate-800 selection:bg-yellow-300 overflow-x-hidden">
      {/* Header */}
      <header className="p-3 md:p-4 px-4 md:px-6 flex justify-between items-center z-20">
        <div>
          <h1 className="text-2xl md:text-4xl font-black text-white drop-shadow-lg tracking-tight" style={{ WebkitTextStroke: '1px rgba(0,0,0,0.1)' }}>
            SEMAPHORE<span className="text-yellow-300">.FUN</span>
          </h1>
          <h2 className="text-xs md:text-sm font-black text-sky-200 uppercase tracking-widest drop-shadow-md">Interactive Learning</h2>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={() => setIsSettingsOpen(true)}
            className="p-2 md:p-3 bg-white/20 hover:bg-white/30 backdrop-blur-md text-white rounded-xl md:rounded-2xl transition-all border-b-2 md:border-b-4 border-white/10 active:border-b-0 active:translate-y-1"
            title="Pengaturan"
          >
            <Settings size={20} className="md:w-6 md:h-6" strokeWidth={3} />
          </button>
          <button 
            onClick={() => setIsAboutOpen(true)}
            className="p-2 md:p-3 bg-white/20 hover:bg-white/30 backdrop-blur-md text-white rounded-xl md:rounded-2xl transition-all border-b-2 md:border-b-4 border-white/10 active:border-b-0 active:translate-y-1"
            title="Tentang"
          >
            <Info size={20} className="md:w-6 md:h-6" strokeWidth={3} />
          </button>
        </div>
      </header>

      {/* About Modal */}
      {isAboutOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
          <div className="bg-white rounded-[2rem] p-6 md:p-8 w-full max-w-sm shadow-2xl relative animate-in fade-in zoom-in duration-200 text-center">
            <button 
              onClick={() => setIsAboutOpen(false)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-colors"
            >
              <X size={24} strokeWidth={3} />
            </button>
            <div className="w-16 h-16 bg-sky-100 text-sky-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Info size={32} strokeWidth={3} />
            </div>
            <h3 className="text-2xl font-black text-slate-800 mb-2">SEMAPHORE.FUN</h3>
            <p className="text-slate-500 font-medium mb-6">Aplikasi Belajar Sandi Semaphore Interaktif.</p>
            
            <div className="bg-slate-50 rounded-xl p-4 mb-6 border-2 border-slate-100 text-left">
              <p className="text-sm text-slate-600 mb-2"><strong>Versi:</strong> 2.0</p>
              <p className="text-sm text-slate-600 mb-2"><strong>Tujuan:</strong> Membantu anggota Pramuka dan masyarakat umum belajar sandi semaphore dengan mudah dan menyenangkan.</p>
              <p className="text-sm text-slate-600"><strong>Developer:</strong> KREASAI.COM</p>
            </div>

            <button 
              onClick={() => setIsAboutOpen(false)}
              className="w-full py-3 bg-sky-500 hover:bg-sky-400 text-white font-bold rounded-xl transition-colors border-b-4 border-sky-700 active:border-b-0 active:translate-y-1"
            >
              Tutup
            </button>
          </div>
        </div>
      )}

      {/* Settings Modal */}
      {isSettingsOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
          <div className="bg-white rounded-[2rem] p-6 md:p-8 w-full max-w-sm shadow-2xl relative animate-in fade-in zoom-in duration-200">
            <button 
              onClick={() => setIsSettingsOpen(false)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-colors"
            >
              <X size={24} strokeWidth={3} />
            </button>
            <h3 className="text-2xl font-black text-slate-800 mb-6 text-center">Pilih Karakter</h3>
            <div className="flex flex-col gap-3">
              {[
                { id: 'pramuka', label: 'Pramuka', desc: 'Karakter Pramuka Indonesia' },
                { id: 'stickman', label: 'Stickman', desc: 'Karakter Garis Sederhana' },
                { id: 'kartun', label: 'Robot Kartun', desc: 'Karakter Robot Lucu' }
              ].map(s => (
                <button
                  key={s.id}
                  onClick={() => { setSkin(s.id as SkinType); setIsSettingsOpen(false); }}
                  className={`p-4 rounded-2xl border-4 text-left transition-all ${
                    skin === s.id 
                      ? 'border-sky-500 bg-sky-50' 
                      : 'border-slate-100 hover:border-sky-200 hover:bg-slate-50'
                  }`}
                >
                  <div className="font-bold text-lg text-slate-800">{s.label}</div>
                  <div className="text-sm text-slate-500 font-medium">{s.desc}</div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* View Toggle */}
      <div className="flex justify-center mt-2 px-2 md:px-4 z-10">
        <div className="bg-white/20 p-1.5 md:p-2 rounded-2xl md:rounded-3xl backdrop-blur-md shadow-inner inline-flex flex-wrap justify-center gap-1.5 md:gap-2">
          {[
            { id: 'single', icon: User, label: 'Satu Huruf', color: 'bg-emerald-400 border-emerald-600 text-emerald-950' },
            { id: 'word', icon: Type, label: 'Ketik Pesan', color: 'bg-amber-400 border-amber-600 text-amber-950' },
            { id: 'all', icon: Grid, label: 'Lihat Semua', color: 'bg-rose-400 border-rose-600 text-rose-950' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => { setViewMode(tab.id as any); setIsPlaying(false); }}
              className={`flex items-center gap-1.5 md:gap-2 px-3 md:px-6 py-2 md:py-3 rounded-xl md:rounded-2xl text-sm md:text-base font-black transition-all border-b-2 md:border-b-4 active:border-b-0 active:translate-y-1 ${
                viewMode === tab.id 
                  ? `${tab.color} shadow-lg scale-105` 
                  : 'bg-white/90 border-slate-300 text-slate-600 hover:bg-white hover:-translate-y-1'
              }`}
            >
              <tab.icon size={16} className="md:w-5 md:h-5" strokeWidth={3} />
              <span className="hidden sm:inline">{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-grow flex flex-col items-center p-2 md:p-6 w-full max-w-6xl mx-auto z-10">
        {viewMode === 'word' ? (
          <div className="w-full max-w-3xl flex flex-col items-center mt-2">
            <div className="bg-white/95 backdrop-blur-xl p-4 md:p-8 rounded-[1.5rem] md:rounded-[2.5rem] shadow-2xl w-full mb-4 md:mb-8 border-2 md:border-4 border-white/50">
              <label className="block text-sm md:text-lg font-black text-slate-400 mb-2 md:mb-3 uppercase tracking-widest text-center">Masukkan Pesan Rahasia</label>
              <div className="flex flex-col sm:flex-row gap-2 md:gap-4">
                <input
                  type="text"
                  value={inputWord}
                  onChange={(e) => {
                    const val = e.target.value.replace(/[^a-zA-Z\s]/g, '').toUpperCase();
                    setInputWord(val);
                    setIsPlaying(false);
                    setPlayingIndex(-1);
                  }}
                  placeholder="Ketik kata di sini..."
                  className="flex-1 px-4 md:px-6 py-3 md:py-4 rounded-xl md:rounded-2xl border-2 md:border-4 border-slate-200 focus:outline-none focus:border-amber-400 focus:ring-4 focus:ring-amber-400/20 text-lg md:text-2xl font-black text-slate-700 transition-all text-center sm:text-left"
                  disabled={isPlaying}
                />
                <button
                  onClick={() => {
                    if (isPlaying) {
                      setIsPlaying(false);
                      setPlayingIndex(-1);
                    } else if (inputWord.trim().length > 0) {
                      setIsPlaying(true);
                      setPlayingIndex(0);
                    }
                  }}
                  disabled={inputWord.trim().length === 0}
                  className={`px-4 md:px-8 py-3 md:py-4 rounded-xl md:rounded-2xl font-black text-sm md:text-xl flex items-center justify-center gap-2 md:gap-3 text-white transition-all border-b-2 md:border-b-4 active:border-b-0 active:translate-y-1 ${
                    inputWord.trim().length === 0 
                      ? 'bg-slate-300 border-slate-400 cursor-not-allowed'
                      : isPlaying 
                        ? 'bg-rose-500 border-rose-700 hover:bg-rose-400 shadow-lg' 
                        : 'bg-emerald-500 border-emerald-700 hover:bg-emerald-400 shadow-lg'
                  }`}
                >
                  {isPlaying ? (
                    <><Square size={18} className="md:w-6 md:h-6" fill="currentColor" /> STOP</>
                  ) : (
                    <><Play size={18} className="md:w-6 md:h-6" fill="currentColor" /> MAINKAN</>
                  )}
                </button>
              </div>
            </div>

            <div className="bg-gradient-to-b from-sky-100 to-white p-4 md:p-8 rounded-[1.5rem] md:rounded-[2.5rem] shadow-2xl w-full max-w-[14rem] sm:max-w-[16rem] md:max-w-md flex flex-col items-center justify-center gap-4 md:gap-8 mb-4 md:mb-8 border-2 md:border-4 border-white mx-auto">
              <div className="w-32 h-32 sm:w-40 sm:h-40 md:w-64 md:h-64 relative z-10">
                <FlagCharacter
                  rightAngle={getCurrentWordAngles()[0]}
                  leftAngle={getCurrentWordAngles()[1]}
                  skin={skin}
                  className="w-full h-full drop-shadow-xl"
                />
              </div>
              <div className="text-center z-20">
                <span className="text-4xl md:text-7xl font-black text-sky-500 bg-white/90 px-6 md:px-10 py-1 md:py-2 rounded-xl md:rounded-3xl shadow-lg border-2 md:border-4 border-sky-100" style={{ WebkitTextStroke: '1px rgba(255,255,255,0.8)' }}>
                  {playingIndex >= 0 && playingIndex < inputWord.length ? (inputWord[playingIndex] === ' ' ? '-' : inputWord[playingIndex]) : '-'}
                </span>
              </div>
            </div>

            {/* Word Display */}
            {inputWord.length > 0 && (
              <div className="flex flex-wrap justify-center gap-1.5 md:gap-3 bg-white/95 backdrop-blur-xl p-4 md:p-8 rounded-[1.5rem] md:rounded-[2.5rem] shadow-2xl border-2 md:border-4 border-white/50 w-full">
                {inputWord.split('').map((char, idx) => (
                  <span
                    key={idx}
                    className={`text-xl md:text-3xl font-black w-10 h-10 md:w-14 md:h-14 flex items-center justify-center rounded-xl md:rounded-2xl transition-all duration-300 border-b-2 md:border-b-4 ${
                      idx === playingIndex
                        ? 'bg-amber-400 border-amber-600 text-amber-950 shadow-lg scale-110 -translate-y-1 md:-translate-y-2'
                        : char === ' '
                        ? 'bg-transparent border-transparent w-4 md:w-6'
                        : 'bg-slate-100 border-slate-200 text-slate-400'
                    }`}
                  >
                    {char}
                  </span>
                ))}
              </div>
            )}
          </div>
        ) : viewMode === 'single' ? (
          <div className="bg-white/95 backdrop-blur-xl p-4 md:p-8 rounded-[1.5rem] md:rounded-[2.5rem] shadow-2xl w-full flex flex-col md:flex-row gap-4 md:gap-8 items-center mt-2 border-2 md:border-4 border-white/50">
            {/* Character Display */}
            <div className="flex-1 flex flex-col items-center justify-center bg-gradient-to-b from-sky-100 to-white rounded-[1.25rem] md:rounded-[2rem] p-4 md:p-8 border-2 md:border-4 border-sky-200 w-full shadow-inner relative">
              <div className="w-40 h-40 md:w-80 md:h-80 relative z-10">
                <FlagCharacter 
                  rightAngle={SEMAPHORE_ANGLES[activeLetter][0]} 
                  leftAngle={SEMAPHORE_ANGLES[activeLetter][1]} 
                  skin={skin}
                  className="drop-shadow-xl"
                />
              </div>
              <div className="text-6xl md:text-9xl font-black text-sky-500 mt-2 md:mt-6 drop-shadow-sm" style={{ WebkitTextStroke: '1px rgba(255,255,255,0.8)' }}>
                {activeLetter}
              </div>
            </div>

            {/* Alphabet Grid */}
            <div className="flex-1 w-full flex flex-col">
              <h3 className="text-base md:text-xl font-black text-slate-400 mb-2 md:mb-4 text-center md:text-left uppercase tracking-widest">Pilih Huruf</h3>
              <div className="grid grid-cols-5 sm:grid-cols-6 md:grid-cols-4 lg:grid-cols-5 gap-1.5 md:gap-3">
                {alphabet.map((letter) => (
                  <button
                    key={letter}
                    onClick={() => setActiveLetter(letter)}
                    className={`aspect-square rounded-xl md:rounded-2xl font-black text-xl md:text-3xl transition-all flex items-center justify-center border-b-2 md:border-b-4 active:border-b-0 active:translate-y-1 ${
                      activeLetter === letter 
                        ? 'bg-yellow-400 border-yellow-600 text-yellow-900 shadow-lg scale-110 z-10' 
                        : 'bg-white border-slate-200 text-slate-500 hover:bg-slate-50 hover:border-slate-300 hover:text-slate-700 hover:-translate-y-1'
                    }`}
                  >
                    {letter}
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-white/95 backdrop-blur-xl p-4 md:p-8 rounded-[1.5rem] md:rounded-[2.5rem] shadow-2xl w-full mt-2 border-2 md:border-4 border-white/50">
            <h3 className="text-lg md:text-2xl font-black text-slate-700 mb-4 md:mb-8 text-center uppercase tracking-widest">Daftar Lengkap Sandi Semaphore</h3>
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-7 gap-2 md:gap-6">
              {alphabet.map((letter) => (
                <div key={letter} className="flex flex-col items-center bg-gradient-to-b from-slate-50 to-slate-100 p-2 md:p-4 rounded-xl md:rounded-3xl border-2 md:border-4 border-slate-200 hover:border-sky-300 hover:shadow-xl hover:-translate-y-1 md:hover:-translate-y-2 transition-all group cursor-pointer" onClick={() => {setActiveLetter(letter); setViewMode('single');}}>
                  <div className="w-12 h-12 md:w-24 md:h-24 mb-2 md:mb-4 group-hover:scale-110 transition-transform">
                    <FlagCharacter 
                      rightAngle={SEMAPHORE_ANGLES[letter][0]} 
                      leftAngle={SEMAPHORE_ANGLES[letter][1]} 
                      skin={skin}
                      className="drop-shadow-md"
                    />
                  </div>
                  <div className="text-2xl md:text-4xl font-black text-slate-400 group-hover:text-sky-500 transition-colors">{letter}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="py-6 text-center text-sm font-black text-white/70 tracking-widest z-10">
        GAME BY KREASAI.COM
      </footer>
    </div>
  );
}
