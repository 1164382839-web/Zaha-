import React from 'react';
import { ZAHA_PRESETS } from '../constants';
import { AnalysisPreset } from '../types';

interface Props {
  onSelect: (preset: AnalysisPreset) => void;
  isLoading: boolean;
}

const AnalysisPresets: React.FC<Props> = ({ onSelect, isLoading }) => {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {ZAHA_PRESETS.map((preset) => (
        <button
          key={preset.id}
          onClick={() => onSelect(preset)}
          disabled={isLoading}
          className="group relative flex flex-col p-4 bg-slate-800/50 hover:bg-slate-800 border border-slate-700 hover:border-blue-500/50 rounded-xl transition-all duration-300 text-left overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          
          <div className="relative z-10">
            <h3 className="text-lg font-semibold text-white mb-1 group-hover:text-blue-400 transition-colors">
              {preset.label}
            </h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              {preset.description}
            </p>
          </div>
          
          <div className="absolute bottom-0 right-0 p-2 opacity-10 group-hover:opacity-20 transition-opacity">
            {/* Abstract icon shape representation */}
            <svg width="40" height="40" viewBox="0 0 40 40" fill="currentColor" className="text-white">
               <path d="M20 0C8.954 0 0 8.954 0 20s8.954 20 20 20 20-8.954 20-20S31.046 0 20 0zm0 36c-8.837 0-16-7.163-16-16S11.163 4 20 4s16 7.163 16 16-7.163 16-16 16z" />
            </svg>
          </div>
        </button>
      ))}
    </div>
  );
};

export default AnalysisPresets;