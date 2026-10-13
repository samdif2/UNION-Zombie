import React from 'react';
import { formatCurrency } from '../utils/calculator';

interface EarningsCardsProps {
  unaTantum: number;
  ricorrente: number;
  unaTantumSubText?: string;
  ricorrenteSubText?: string;
  levelOnlyUnaTantum?: number;
  levelOnlyRicorrente?: number;
  levelLabel?: string;
}

export const EarningsCards: React.FC<EarningsCardsProps> = ({
  unaTantum,
  ricorrente,
  unaTantumSubText,
  ricorrenteSubText,
  levelOnlyUnaTantum,
  levelOnlyRicorrente,
  levelLabel,
}) => {
  // Per l'Una tantum: dal livello 1 al livello 5, mostrare in grande l'Una tantum
  // guadagnato per quel livello e sotto in piccolo il totale cumulativo dal livello 0 a quel livello
  const mainUnaTantum =
    levelOnlyUnaTantum !== undefined ? levelOnlyUnaTantum : unaTantum;

  const displayUnaTantumSub =
    unaTantumSubText !== undefined
      ? unaTantumSubText
      : levelOnlyUnaTantum !== undefined
      ? `Totale: ${formatCurrency(unaTantum)}`
      : null;

  // Ricorrente rimane invariato: in grande il totale, in piccolo il livello
  const displayRicorrenteSub =
    ricorrenteSubText !== undefined
      ? ricorrenteSubText
      : levelOnlyRicorrente !== undefined
      ? `${levelLabel ? `${levelLabel}: ` : ''}${formatCurrency(levelOnlyRicorrente)}`
      : null;

  return (
    <div className="flex flex-col sm:flex-row md:flex-col landscape:flex-col gap-3 sm:gap-3.5 w-full">
      {/* Riquadro Superiore: Una tantum (appena più sopra) */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-4.5 shadow-sm flex flex-col items-center justify-center text-center w-full">
        <h4 className="text-sm sm:text-base font-bold text-slate-700 mb-0.5">
          Una tantum
        </h4>
        <span className="text-2xl sm:text-3xl font-extrabold text-[#0284C7] tracking-tight">
          {formatCurrency(mainUnaTantum)}
        </span>
        {displayUnaTantumSub && (
          <span className="text-[11px] sm:text-xs text-slate-500 font-semibold mt-1 bg-slate-50 border border-slate-200/90 rounded-lg px-2 py-0.5">
            {displayUnaTantumSub}
          </span>
        )}
      </div>

      {/* Riquadro Inferiore: Ricorrente (in linea con Nuovi Clienti e Collaboratori) */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-4.5 shadow-sm flex flex-col items-center justify-center text-center w-full">
        <h4 className="text-sm sm:text-base font-bold text-slate-700 mb-0.5">
          Ricorrente
        </h4>
        <span className="text-2xl sm:text-3xl font-extrabold text-[#FF6B00] tracking-tight">
          {formatCurrency(ricorrente)}
        </span>
        {displayRicorrenteSub && (
          <span className="text-[11px] sm:text-xs text-slate-500 font-semibold mt-1 bg-slate-50 border border-slate-200/90 rounded-lg px-2 py-0.5">
            {displayRicorrenteSub}
          </span>
        )}
      </div>
    </div>
  );
};
