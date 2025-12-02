import React, { useState } from 'react';
import Header from './components/Header';
import ImageWorkspace from './components/ImageWorkspace';
import AnalysisPresets from './components/AnalysisPresets';
import Button from './components/Button';
import { AnalysisPreset, AppState } from './types';
import { generateImageEdit } from './services/geminiService';
import { MAX_FILE_SIZE_MB, ALLOWED_FILE_TYPES } from './constants';

const App: React.FC = () => {
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [appState, setAppState] = useState<AppState>(AppState.IDLE);
  const [customPrompt, setCustomPrompt] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleFileUpload = (file: File) => {
    if (file.size > MAX_FILE_SIZE_MB * 1024 * 1024) {
      setErrorMsg(`File too large. Max size is ${MAX_FILE_SIZE_MB}MB.`);
      return;
    }
    if (!ALLOWED_FILE_TYPES.includes(file.type)) {
      setErrorMsg("Invalid file type. Please upload PNG, JPG, or WebP.");
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      setOriginalImage(e.target?.result as string);
      setGeneratedImage(null);
      setErrorMsg(null);
    };
    reader.readAsDataURL(file);
  };

  const handleGenerate = async (prompt: string) => {
    if (!originalImage) return;

    setAppState(AppState.PROCESSING);
    setErrorMsg(null);

    try {
      // Using the Gemini service
      const resultImage = await generateImageEdit(originalImage, prompt);
      setGeneratedImage(resultImage);
      setAppState(AppState.SUCCESS);
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || "Something went wrong during generation.");
      setAppState(AppState.ERROR);
    } finally {
      // If error, we keep processing state off, if success same.
      if (appState !== AppState.ERROR) {
          // just to ensure we unlock UI
      }
      // Note: appState update might be async, relying on finally block to reset loading visually if needed
      if(appState === AppState.PROCESSING) { 
         // This check is slightly redundant due to closure capture but safe
         setAppState(prev => prev === AppState.PROCESSING ? AppState.IDLE : prev); 
      }
      setAppState(AppState.IDLE);
    }
  };

  const handlePresetSelect = (preset: AnalysisPreset) => {
    handleGenerate(preset.prompt);
  };

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customPrompt.trim()) return;
    handleGenerate(customPrompt);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-blue-500/30">
      <Header />
      
      <main className="pt-24 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        
        {/* Error Notification */}
        {errorMsg && (
          <div className="mb-6 p-4 bg-red-900/30 border border-red-800 rounded-lg text-red-200 flex items-center justify-between">
            <span>{errorMsg}</span>
            <button onClick={() => setErrorMsg(null)} className="text-red-400 hover:text-white">&times;</button>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Main Visual Area */}
          <div className="lg:col-span-8 space-y-6">
            <ImageWorkspace 
              originalImage={originalImage}
              generatedImage={generatedImage}
              isProcessing={appState === AppState.PROCESSING}
              onUpload={handleFileUpload}
              onClear={() => {
                setOriginalImage(null);
                setGeneratedImage(null);
                setCustomPrompt('');
                setErrorMsg(null);
              }}
            />
          </div>

          {/* Controls Sidebar */}
          <div className="lg:col-span-4 space-y-8">
            
            {/* Context aware controls */}
            {!originalImage ? (
               <div className="bg-slate-900/50 rounded-2xl p-6 border border-slate-800">
                  <h3 className="text-lg font-semibold text-white mb-2">Instructions</h3>
                  <ul className="list-disc list-inside text-slate-400 space-y-2 text-sm">
                    <li>Upload an interior design photo.</li>
                    <li>Select an analysis preset (Material, Lighting, etc.).</li>
                    <li>Or use the "Nano Banana" text prompt to apply custom edits like "Add a retro filter".</li>
                  </ul>
               </div>
            ) : (
              <>
                {/* Presets */}
                <div>
                  <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                    <svg className="w-5 h-5 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                    </svg>
                    Zaha Analysis Suite
                  </h2>
                  <div className="grid grid-cols-1 gap-3">
                    {/* Reusing logic from AnalysisPresets but simplified for sidebar layout */}
                    <AnalysisPresets onSelect={handlePresetSelect} isLoading={appState === AppState.PROCESSING} />
                  </div>
                </div>

                {/* Custom Edit / Nano Banana */}
                <div className="bg-slate-900/80 rounded-2xl p-6 border border-slate-800 shadow-xl">
                  <h2 className="text-lg font-semibold text-white mb-2 flex items-center gap-2">
                    <svg className="w-5 h-5 text-yellow-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                    </svg>
                    Custom Edit (Nano Banana)
                  </h2>
                  <p className="text-sm text-slate-400 mb-4">
                    Describe any change you want to make to the image. 
                  </p>
                  
                  <form onSubmit={handleCustomSubmit} className="space-y-3">
                    <textarea
                      value={customPrompt}
                      onChange={(e) => setCustomPrompt(e.target.value)}
                      placeholder='E.g., "Add a retro filter", "Change the wall color to concrete", "Make it look like a sketch"'
                      className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 text-sm text-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none resize-none h-24 placeholder:text-slate-600"
                      disabled={appState === AppState.PROCESSING}
                    />
                    <Button 
                      type="submit" 
                      isLoading={appState === AppState.PROCESSING}
                      className="w-full"
                      disabled={!customPrompt.trim()}
                    >
                      Generate Edit
                    </Button>
                  </form>
                </div>
              </>
            )}
            
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;