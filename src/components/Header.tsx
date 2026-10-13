import React from 'react';
import { Home, ArrowRight, RotateCcw, Filter } from 'lucide-react';

interface HeaderProps {
  currentPage: 'home' | 'funnel';
  onNavigate: (page: 'home' | 'funnel') => void;
  onReset?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentPage,
  onNavigate,
  onReset,
}) => {
  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-wrap items-center justify-between gap-3">
        {/* Brand & Dynamic Title */}
        <div className="flex items-center gap-3">
          <div className="flex items-center cursor-pointer" onClick={() => onNavigate('home')}>
            <span className="font-extrabold tracking-tight text-2xl text-[#00A8E8]">
              U<span className="text-[#0284C7]">N</span><span className="text-[#FF6B00]">I</span><span className="text-[#F97316]">ON</span>
            </span>
          </div>
          <div className="h-6 w-px bg-slate-200" aria-hidden="true" />
          <h1 className="text-base sm:text-lg font-bold text-slate-800 tracking-tight">
            {currentPage === 'home'
              ? 'Sistema di lavoro scaccia Zombie'
              : 'FUNNEL DI CONVERSIONE'}
          </h1>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          {currentPage === 'home' ? (
            /* Tasto colorato "Strategia" che porta al Funnel */
            <button
              type="button"
              onClick={() => onNavigate('funnel')}
              className="inline-flex items-center gap-2 px-4.5 py-2 text-xs sm:text-sm font-extrabold text-white bg-gradient-to-r from-[#FF6B00] via-[#F97316] to-[#0284C7] hover:opacity-95 rounded-xl shadow-sm hover:shadow-md transition-all cursor-pointer transform hover:-translate-y-0.5 active:translate-y-0"
              title="Vai alla Strategia Funnel"
            >
              <span>Strategia</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            /* Pulsanti nella pagina del Funnel: Home e Reset (Copia Dati eliminato) */
            <>
              {/* Tasto Home */}
              <button
                type="button"
                onClick={() => onNavigate('home')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:text-slate-900 bg-white hover:bg-slate-50 rounded-lg border border-slate-200 shadow-2xs transition-colors cursor-pointer"
                title="Torna alla Home Page"
              >
                <Home className="w-3.5 h-3.5 text-slate-500" />
                <span>Home</span>
              </button>

              {/* Tasto Reset */}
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
            </>
          )}
        </div>
      </div>
    </header>
  );
};
