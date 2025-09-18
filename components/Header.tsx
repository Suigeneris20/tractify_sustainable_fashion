
import React from 'react';

const LeafIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 sm:h-10 sm:w-10 text-emerald-500" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M15.12 3.688a.75.75 0 01.288 1.033l-5.25 9.187a.75.75 0 01-1.32-.754l5.25-9.187a.75.75 0 011.032-.279zM5.568 5.627a.75.75 0 011.32.754l-2.25 3.937A.75.75 0 013.318 9.5l2.25-3.873z" clipRule="evenodd" />
        <path d="M10 18a8 8 0 100-16 8 8 0 000 16zM4.155 6.832a6.5 6.5 0 019.267-6.023.75.75 0 01.378 1.343 6.502 6.502 0 01-6.735 9.805.75.75 0 01-1.028-1.03A6.5 6.5 0 014.155 6.832z" />
    </svg>
);


const Header: React.FC = () => {
  return (
    <header className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-center py-6 text-center">
          <LeafIcon />
          <div className="ml-4">
            <h1 className="text-3xl sm:text-4xl font-bold text-slate-800 tracking-tight">Tractify</h1>
            <p className="text-sm sm:text-base text-slate-500 mt-1">Your guide to sustainable fashion.</p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
