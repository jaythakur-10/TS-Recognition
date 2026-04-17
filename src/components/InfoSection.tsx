import React from 'react';
import { motion } from 'motion/react';

export default function InfoSection() {
  return (
    <div className="px-4 md:px-10 py-10">
      {/* Model Metrics */}
      <section id="model-info" className="border-t border-[var(--color-line)] pt-10 mb-20">
        <h3 className="mono-label mb-8">Performance Metrics</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { label: "Accuracy", val: "99.4%" },
            { label: "Inference", val: "12ms" },
            { label: "Dataset", val: "GTSRB" },
            { label: "Parameters", val: "23.5M" }
          ].map((metric, i) => (
            <div key={i} className="bg-[var(--color-grey)] p-6 rounded-lg">
              <span className="block text-[11px] font-bold uppercase tracking-wider opacity-50 mb-2">{metric.label}</span>
              <span className="text-3xl font-black">{metric.val}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Tech Stack */}
      <section className="flex flex-wrap gap-3">
        {[
          "Python 3.9", "TensorFlow", "Keras", "FastAPI", "React", "TypeScript", "Vite"
        ].map((tech, i) => (
          <span 
            key={i} 
            className="bg-[var(--color-grey)] px-4 py-2 border border-[var(--color-line)] rounded-sm font-mono text-[11px] font-bold uppercase"
          >
            {tech}
          </span>
        ))}
      </section>
    </div>
  );
}

