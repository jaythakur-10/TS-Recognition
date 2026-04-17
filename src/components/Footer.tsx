import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-black text-white px-4 md:px-10 py-12 mt-20">
      <div className="flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-xl font-black uppercase tracking-tighter">
          SignSense <span className="text-blue-500">AI</span>
        </div>
        <div className="mono-label text-white/60">
          © 2026 RESEARCH LAB // OPEN WORLD INTELLIGENCE
        </div>
        <div className="flex gap-8 font-bold uppercase text-[10px] tracking-widest">
           <a href="#" className="hover:text-blue-400">Privacy</a>
           <a href="#" className="hover:text-blue-400">License</a>
           <a href="#" className="hover:text-blue-400">Github</a>
        </div>
      </div>
    </footer>
  );
}

