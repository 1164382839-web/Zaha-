import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-slate-900/80 backdrop-blur-md border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-lg">
            Z
          </div>
          <h1 className="text-xl font-bold tracking-tight text-white">
            <span className="text-slate-400 font-light">ZAHA</span>VISION
          </h1>
        </div>
        <div className="hidden md:flex items-center space-x-6 text-sm text-slate-400">
          <span>Powered by Gemini 2.5 Flash Image</span>
        </div>
      </div>
    </header>
  );
};

export default Header;