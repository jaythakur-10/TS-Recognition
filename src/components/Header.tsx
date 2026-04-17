import React from 'react';

export default function Header() {
  return (
    <header className="border-b-2 border-black py-10 px-4 md:px-10 flex flex-col md:flex-row justify-between items-baseline gap-4 md:gap-0">
      <div className="text-2xl font-black uppercase tracking-tighter">
        SignSense <span className="text-blue-600">AI</span>
      </div>
      <div className="mono-label">
        DEEP LEARNING // TRAFFIC SIGN CLASSIFICATION // v2.0.4
      </div>
    </header>
  );
}

