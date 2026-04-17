import React, { useState, useRef } from 'react';
import { motion } from 'motion/react';
import { X, Loader2 } from 'lucide-react';

interface UploadSectionProps {
  onPredict: (file: File) => void;
  isProcessing: boolean;
}

export default function UploadSection({ onPredict, isProcessing }: UploadSectionProps) {
  const [dragActive, setDragActive] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = (file: File) => {
    if (file && file.type.startsWith('image/')) {
      setSelectedFile(file);
      const reader = new FileReader();
      reader.onload = (e) => setPreview(e.target?.result as string);
      reader.readAsDataURL(file);
    }
  };

  const onDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') setDragActive(true);
    else if (e.type === 'dragleave') setDragActive(false);
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  return (
    <section id="predict" className="px-4 md:px-10 py-10">
      <div className="bold-card max-w-lg mx-auto lg:mx-0">
        <h3 className="text-lg font-black uppercase mb-6 tracking-tight">Input Data</h3>
        
        <div className="mb-6 relative">
          {!preview ? (
            <div
              onDragEnter={onDrag}
              onDragOver={onDrag}
              onDragLeave={onDrag}
              onDrop={onDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`
                h-48 border-2 border-dashed flex flex-col items-center justify-center transition-all cursor-pointer
                ${dragActive ? 'bg-slate-100 border-black' : 'bg-slate-50 border-slate-300 hover:border-black'}
              `}
            >
              <input
                ref={fileInputRef}
                type="file"
                className="hidden"
                accept="image/*"
                onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
              />
              <span className="font-bold uppercase text-sm tracking-widest">Drag & Drop Image</span>
              <span className="mono-label mt-2">JPG, PNG (MAX 5MB)</span>
            </div>
          ) : (
            <div className="relative border-2 border-black h-64 overflow-hidden bg-black">
              <img
                src={preview}
                alt="Preview"
                className="w-full h-full object-cover opacity-80"
              />
              <button
                onClick={() => { setPreview(null); setSelectedFile(null); }}
                className="absolute top-2 right-2 bg-white text-black size-8 flex items-center justify-center font-bold"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        <button
          onClick={() => selectedFile && onPredict(selectedFile)}
          disabled={isProcessing || !selectedFile}
          className="button-bold w-full flex items-center justify-center gap-3 disabled:opacity-50"
        >
          {isProcessing && <Loader2 className="w-4 h-4 animate-spin" />}
          {isProcessing ? 'Processing...' : 'Predict Label'}
        </button>
      </div>
    </section>
  );
}

