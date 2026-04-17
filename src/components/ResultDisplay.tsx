import React from 'react';
import { motion } from 'motion/react';
import { PredictionResult } from '../services/gemini';

interface ResultDisplayProps {
  result: PredictionResult | null;
  error: string | null;
}

export default function ResultDisplay({ result, error }: ResultDisplayProps) {
  if (!result && !error) return null;

  return (
    <section className="px-4 md:px-10 py-10">
      <div className="max-w-4xl mx-auto">
        {error ? (
          <div className="bold-card bg-red-400 text-white border-none p-6">
            <h3 className="font-black uppercase text-xl mb-2">Analysis Failed</h3>
            <p className="font-bold">{error}</p>
          </div>
        ) : result ? (
          <div className="bold-card bg-[var(--color-accent)]">
             <div className="inline-block bg-black text-white text-[10px] font-black uppercase px-2 py-1 mb-6 tracking-widest">
                Classification Result
             </div>

             <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div>
                   <div className="border-2 border-black bg-black mb-6 relative group overflow-hidden h-64 md:h-full">
                      <div className="absolute top-2 right-2 text-white font-mono text-[10px] z-10 opacity-70">METRIC_A_2801</div>
                      <div className="absolute inset-0 border-2 border-[#00FF00] m-10 pointer-events-none shadow-[0_0_15px_rgba(0,255,0,0.5)] z-20"></div>
                      <div className="w-full h-full flex items-center justify-center text-white text-8xl font-black opacity-10">
                         {result.label[0]}
                      </div>
                   </div>
                </div>

                <div className="flex flex-col justify-center">
                   <h2 className="text-4xl md:text-6xl leading-none mb-6 font-black italic">
                      {result.label}
                   </h2>

                   <div className="space-y-6">
                      <div>
                         <div className="h-1 bg-black/10 w-full mb-2">
                            <motion.div 
                               initial={{ width: 0 }}
                               animate={{ width: `${result.confidence * 100}%` }}
                               className="h-full bg-black"
                            />
                         </div>
                         <div className="flex justify-between items-baseline font-mono text-sm font-bold">
                            <span>CONFIDENCE</span>
                            <span>{(result.confidence * 100).toFixed(2)}%</span>
                         </div>
                      </div>

                      <div className="border-t border-black pt-6">
                         <span className="mono-label block mb-2">Functional Directive</span>
                         <p className="font-bold leading-tight">
                            {result.explanation}
                         </p>
                      </div>

                      <div className="bg-black text-white p-4 font-mono text-xs uppercase tracking-tight">
                         Status: Verified // Class: {result.category}
                      </div>
                   </div>
                </div>
             </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}

