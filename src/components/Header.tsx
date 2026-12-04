import React from 'react';
import { RotateCcw } from 'lucide-react';

interface HeaderProps {
  onReset?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onReset }) => {
  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-wrap items-center justify-between gap-3">
        {/* Brand & Title */}
        <div className="flex items-center gap-3">
          <div className="flex items-center">
            <span className="font-extrabold tracking-tight text-2xl text-[#00A8E8]">
              U<span className="text-[#0284C7]">N</span><span className="text-[#FF6B00]">I</span><span className="text-[#F97316]">ON</span>
            </span>
          </div>
          <div className="h-6 w-px bg-slate-200" aria-hidden="true" />
          <h1 className="text-base sm:text-lg font-bold text-slate-800 tracking-tight">
            Strategia scaccia Zombie
          </h1>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          {onReset && (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-lg border border-slate-200 transition-colors cursor-pointer shadow-2xs"
              title="Resetta tutto"
            >
              <RotateCcw className="w-3.5 h-3.5 text-slate-500" />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
