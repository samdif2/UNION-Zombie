import React from 'react';
import { formatCurrency } from '../utils/calculator';

interface EarningsCardsProps {
  unaTantum: number;
  ricorrente: number;
  levelOnlyUnaTantum?: number;
  levelOnlyRicorrente?: number;
  levelLabel?: string;
}

export const EarningsCards: React.FC<EarningsCardsProps> = ({
  unaTantum,
  ricorrente,
  levelOnlyUnaTantum,
  levelOnlyRicorrente,
  levelLabel,
}) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 transition-all duration-500 animate-in fade-in slide-in-from-bottom-3">
      {/* Riquadro Sinistro: Una tantum */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6 shadow-sm flex flex-col items-center justify-center text-center">
        <h4 className="text-base sm:text-lg font-bold text-slate-700 mb-1">
          Una tantum
        </h4>
        <span className="text-3xl sm:text-4xl font-extrabold text-[#0284C7] tracking-tight">
          {formatCurrency(unaTantum)}
        </span>
        {levelOnlyUnaTantum !== undefined && (
          <span className="text-xs text-slate-500 font-semibold mt-1.5 bg-slate-50 border border-slate-200/90 rounded-lg px-2.5 py-1">
            {levelLabel ? `${levelLabel}: ` : ''}{formatCurrency(levelOnlyUnaTantum)}
          </span>
        )}
      </div>

      {/* Riquadro Destro: Ricorrente */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6 shadow-sm flex flex-col items-center justify-center text-center">
        <h4 className="text-base sm:text-lg font-bold text-slate-700 mb-1">
          Ricorrente
        </h4>
        <span className="text-3xl sm:text-4xl font-extrabold text-[#FF6B00] tracking-tight">
          {formatCurrency(ricorrente)}
        </span>
        {levelOnlyRicorrente !== undefined && (
          <span className="text-xs text-slate-500 font-semibold mt-1.5 bg-slate-50 border border-slate-200/90 rounded-lg px-2.5 py-1">
            {levelLabel ? `${levelLabel}: ` : ''}{formatCurrency(levelOnlyRicorrente)}
          </span>
        )}
      </div>
    </div>
  );
};
