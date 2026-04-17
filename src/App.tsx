/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import UploadSection from './components/UploadSection';
import ResultDisplay from './components/ResultDisplay';
import InfoSection from './components/InfoSection';
import Footer from './components/Footer';
import { predictTrafficSign, PredictionResult } from './services/gemini';

export default function App() {
  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState<PredictionResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handlePredict = async (file: File) => {
    setIsProcessing(true);
    setResult(null);
    setError(null);

    try {
      const base64 = await fileToBase64(file);
      const prediction = await predictTrafficSign(base64, file.type);
      setResult(prediction);
      
      // Smooth scroll to results
      setTimeout(() => {
        document.getElementById('results-view')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred during analysis.');
    } finally {
      setIsProcessing(false);
    }
  };

  const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = (error) => reject(error);
    });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow">
        <Hero />
        
        <UploadSection 
          onPredict={handlePredict} 
          isProcessing={isProcessing} 
        />
        
        <div id="results-view">
          <ResultDisplay result={result} error={error} />
        </div>
        
        <InfoSection />
      </main>

      <Footer />
    </div>
  );
}

