import React, { useRef, useState, useEffect } from 'react';
import Button from './Button';

interface Props {
  originalImage: string | null;
  generatedImage: string | null;
  isProcessing: boolean;
  onUpload: (file: File) => void;
  onClear: () => void;
}

const ImageWorkspace: React.FC<Props> = ({ 
  originalImage, 
  generatedImage, 
  isProcessing, 
  onUpload,
  onClear
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleDrag = (e: MouseEvent | TouchEvent) => {
    if (!isDragging || !containerRef.current) return;
    
    const rect = containerRef.current.getBoundingClientRect();
    const x = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const position = ((x - rect.left) / rect.width) * 100;
    
    setSliderPosition(Math.min(Math.max(position, 0), 100));
  };

  useEffect(() => {
    const handleUp = () => setIsDragging(false);
    window.addEventListener('mouseup', handleUp);
    window.addEventListener('touchend', handleUp);
    window.addEventListener('mousemove', handleDrag);
    window.addEventListener('touchmove', handleDrag);

    return () => {
      window.removeEventListener('mouseup', handleUp);
      window.removeEventListener('touchend', handleUp);
      window.removeEventListener('mousemove', handleDrag);
      window.removeEventListener('touchmove', handleDrag);
    };
  }, [isDragging]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      onUpload(e.target.files[0]);
    }
  };

  if (!originalImage) {
    return (
      <div className="w-full h-[500px] border-2 border-dashed border-slate-700 rounded-2xl flex flex-col items-center justify-center bg-slate-800/30 text-center p-8 transition-colors hover:border-blue-500/50 hover:bg-slate-800/50">
        <div className="w-20 h-20 bg-slate-800 rounded-full flex items-center justify-center mb-6 shadow-lg">
          <svg className="w-10 h-10 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        </div>
        <h3 className="text-2xl font-bold text-white mb-2">Upload an Interior Image</h3>
        <p className="text-slate-400 mb-8 max-w-md">
          Start by uploading a photo of a room. Use the Zaha Vision engine to analyze, restructure, and edit the space.
        </p>
        <input
          type="file"
          ref={fileInputRef}
          className="hidden"
          accept="image/*"
          onChange={handleFileChange}
        />
        <div className="flex gap-4">
          <Button onClick={() => fileInputRef.current?.click()}>
            Select Image
          </Button>
          {/* Default Image Loader Button for Demo */}
           <Button variant="secondary" onClick={async () => {
              // Fetch a sample image and convert to File/Blob then pass up
              try {
                  const res = await fetch("https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2000&auto=format&fit=crop");
                  const blob = await res.blob();
                  const file = new File([blob], "demo-interior.jpg", { type: blob.type });
                  onUpload(file);
              } catch(e) {
                  console.error(e);
                  alert("Could not load demo image");
              }
           }}>
             Try Demo Image
           </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full rounded-2xl overflow-hidden shadow-2xl bg-black aspect-[4/3] group">
      {/* Comparison View */}
      <div 
        ref={containerRef}
        className="relative w-full h-full select-none cursor-col-resize"
        onMouseDown={() => setIsDragging(true)}
        onTouchStart={() => setIsDragging(true)}
      >
        {/* Background (Generated or Original if no generated) */}
        <div className="absolute inset-0">
             {generatedImage ? (
                 <img 
                    src={generatedImage} 
                    alt="Analyzed" 
                    className="w-full h-full object-contain bg-black"
                 />
             ) : (
                <div className="w-full h-full flex items-center justify-center bg-slate-900 text-slate-500">
                    <span className="animate-pulse">Waiting for analysis...</span>
                </div>
             )}
        </div>

        {/* Foreground (Original) - Clipped */}
        <div 
            className="absolute inset-0 overflow-hidden border-r border-white/50"
            style={{ width: generatedImage ? `${sliderPosition}%` : '100%' }}
        >
          <img 
            src={originalImage} 
            alt="Original" 
            className="absolute inset-0 w-full h-full object-contain bg-black"
            style={{ 
                // We need to counteract the container width clipping to keep image static
                width: generatedImage ? `${100 * (100/sliderPosition)}%` : '100%',
                maxWidth: 'none'
            }} 
          />
        </div>

        {/* Slider Handle */}
        {generatedImage && (
            <div 
                className="absolute top-0 bottom-0 w-1 bg-white cursor-col-resize flex items-center justify-center shadow-[0_0_20px_rgba(0,0,0,0.5)]"
                style={{ left: `${sliderPosition}%` }}
            >
                <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-lg transform scale-0 group-hover:scale-100 transition-transform duration-200">
                    <svg className="w-4 h-4 text-slate-900" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l4-4 4 4m0 6l-4 4-4-4" />
                    </svg>
                </div>
            </div>
        )}
      </div>

      {/* Controls Overlay */}
      <div className="absolute top-4 right-4 flex space-x-2">
        <Button variant="secondary" className="bg-black/50 backdrop-blur-sm text-xs py-1 px-3" onClick={onClear}>
          New Image
        </Button>
      </div>
      
      {/* Labels */}
      <div className="absolute bottom-4 left-4 pointer-events-none">
        <span className="bg-black/50 backdrop-blur-sm text-white text-xs px-2 py-1 rounded">Original</span>
      </div>
      {generatedImage && (
        <div className="absolute bottom-4 right-4 pointer-events-none">
            <span className="bg-blue-600/80 backdrop-blur-sm text-white text-xs px-2 py-1 rounded">Zaha Vision</span>
        </div>
      )}

      {/* Processing Overlay */}
      {isProcessing && (
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex flex-col items-center justify-center z-20">
            <div className="w-16 h-16 border-4 border-blue-500/30 border-t-blue-500 rounded-full animate-spin mb-4"></div>
            <p className="text-white font-medium animate-pulse">Analyzing Geometry...</p>
        </div>
      )}
    </div>
  );
};

export default ImageWorkspace;