import React from 'react';
import { motion } from 'motion/react';

export default function Hero() {
  return (
    <div className="px-4 md:px-10 py-10 md:py-20">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-12 lg:gap-20">
        <div>
          <motion.h1 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-[60px] md:text-[82px] leading-[0.85] font-black uppercase tracking-[-3px] mb-8"
          >
            Traffic<br />Sign<br />Recognition
          </motion.h1>
          <p className="text-lg md:text-xl max-w-xl leading-snug text-slate-700 mb-12">
            Utilizing Convolutional Neural Networks (CNN) to achieve superhuman accuracy 
            in real-time traffic sign detection and classification for autonomous vehicle systems.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { num: "01", label: "Upload high-res traffic imagery" },
              { num: "02", label: "Preprocessing & Tiling" },
              { num: "03", label: "Model Inference (GTSRB)" },
              { num: "04", label: "Class Label Output" }
            ].map((step, i) => (
              <div key={i} className="flex flex-col">
                <span className="font-mono font-bold text-sm border-b-2 border-black mb-2 pb-1">{step.num}</span>
                <span className="text-[11px] leading-tight text-slate-500 uppercase font-bold">{step.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Sidebar Info - Will be populated by InfoSection metrics logically but here we keep the visual flow */}
        <div className="hidden lg:flex flex-col gap-6">
          <div className="bold-card bg-slate-100 border-dashed">
            <span className="mono-label block mb-4">Laboratory Notes</span>
            <p className="text-sm italic text-slate-600">
              "The integration of GTSRB benchmarks ensures a baseline performance 
              exceeding 99% in controlled environments."
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

