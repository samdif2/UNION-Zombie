import React from 'react';
import { FunnelCalculation } from '../types';
import { formatNumber, formatPercentage } from '../utils/calculator';
import { UserCheck, Briefcase, Lock, Unlock } from 'lucide-react';

interface FunnelChartProps {
  calculation: FunnelCalculation;
  showDecimals?: boolean;
  revealedLevel: number;
  onRevealStage: (level: number) => void;
}

// Geometric coordinates for each trapezoid layer in SVG (860x485 coordinate space)
const STAGE_GEOMETRY = [
  { topY: 15, bottomY: 88, topW: 580, bottomW: 480 },  // Level 1: Invio Messaggio/chiamata
  { topY: 96, bottomY: 169, topW: 470, bottomW: 380 }, // Level 2: Invio Video intro
  { topY: 177, bottomY: 250, topW: 370, bottomW: 280 }, // Level 3: Invio Video 2 / Presentazione
  { topY: 258, bottomY: 331, topW: 270, bottomW: 190 }, // Level 4: Follow UP
  { topY: 339, bottomY: 412, topW: 180, bottomW: 110 }, // Level 5: Chiusura
];

// Locked stage display labels
const LOCKED_LABELS: Record<number, string> = {
  2: 'Fase 2 : Invio Video intro',
  3: 'Fase 3 : Invio Video 2 / Presentazione',
  4: 'Fase 4 : Follow UP',
  5: 'Fase 5 : Chiusura',
};

export const FunnelChart: React.FC<FunnelChartProps> = ({
  calculation,
  showDecimals = false,
  revealedLevel,
  onRevealStage,
}) => {
  const cx = 430; // Center X of the 860px width viewBox
  const isFinalRevealed = revealedLevel >= 5;

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6 shadow-sm flex flex-col h-full justify-between">
      {/* SVG Funnel Container */}
      <div className="relative w-full max-w-3xl mx-auto py-2">
        <svg
          viewBox="0 0 860 485"
          className="w-full h-auto overflow-visible select-none drop-shadow-xs"
          role="img"
          aria-label="Grafico a imbuto di conversione UNION"
        >
          <defs>
            {/* Gradients for each 5 levels */}
            <linearGradient id="grad-level-1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="100%" stopColor="#00A8E8" />
            </linearGradient>
            <linearGradient id="grad-level-2" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0284C7" />
              <stop offset="100%" stopColor="#0369A1" />
            </linearGradient>
            <linearGradient id="grad-level-3" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#2563EB" />
              <stop offset="100%" stopColor="#1D4ED8" />
            </linearGradient>
            <linearGradient id="grad-level-4" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FB923C" />
              <stop offset="100%" stopColor="#F97316" />
            </linearGradient>
            <linearGradient id="grad-level-5" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FF6B00" />
              <stop offset="100%" stopColor="#EA580C" />
            </linearGradient>

            {/* Gradients for locked stages */}
            <linearGradient id="grad-locked-ready" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#E2E8F0" />
              <stop offset="100%" stopColor="#CBD5E1" />
            </linearGradient>
            <linearGradient id="grad-locked-disabled" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F1F5F9" />
              <stop offset="100%" stopColor="#E2E8F0" />
            </linearGradient>

            <filter id="funnel-shadow" x="-5%" y="-5%" width="110%" height="115%">
              <feDropShadow dx="0" dy="2" stdDeviation="2" floodColor="#0F172A" floodOpacity="0.08" />
            </filter>
          </defs>

          {/* 5 Funnel Trapezoids */}
          {calculation.stages.map((stage, idx) => {
            const geo = STAGE_GEOMETRY[idx];
            const isRevealed = stage.level <= revealedLevel;
            const isNextToUnlock = stage.level === revealedLevel + 1;

            const x1 = cx - geo.topW / 2;
            const x2 = cx + geo.topW / 2;
            const x3 = cx + geo.bottomW / 2;
            const x4 = cx - geo.bottomW / 2;
            const yTop = geo.topY;
            const yBot = geo.bottomY;

            const pathD = `M ${x1} ${yTop} L ${x2} ${yTop} L ${x3} ${yBot} L ${x4} ${yBot} Z`;
            const midY = (yTop + yBot) / 2;

            const handleStageClick = () => {
              if (isNextToUnlock) {
                onRevealStage(stage.level);
              }
            };

            return (
              <g
                key={stage.id}
                onClick={handleStageClick}
                className={`transition-all duration-300 ${
                  isNextToUnlock
                    ? 'cursor-pointer hover:opacity-95'
                    : isRevealed
                    ? 'cursor-default'
                    : 'cursor-not-allowed opacity-75'
                }`}
              >
                {/* Trapezoid Body */}
                <path
                  d={pathD}
                  fill={
                    isRevealed
                      ? `url(#grad-level-${idx + 1})`
                      : isNextToUnlock
                      ? 'url(#grad-locked-ready)'
                      : 'url(#grad-locked-disabled)'
                  }
                  filter="url(#funnel-shadow)"
                  stroke={
                    isRevealed
                      ? 'rgba(255,255,255,0.45)'
                      : isNextToUnlock
                      ? '#94A3B8'
                      : '#CBD5E1'
                  }
                  strokeWidth={isNextToUnlock ? 1.5 : 1}
                  strokeDasharray={!isRevealed && !isNextToUnlock ? '3 3' : undefined}
                />

                {/* Subtle top edge highlight */}
                <line
                  x1={x1 + 4}
                  y1={yTop + 1}
                  x2={x2 - 4}
                  y2={yTop + 1}
                  stroke={isRevealed ? 'rgba(255,255,255,0.6)' : 'rgba(255,255,255,0.4)'}
                  strokeWidth="1.5"
                />

                {/* Center Content */}
                {isRevealed ? (
                  // Revealed stage: Description + Count
                  <g pointerEvents="none" className="transition-opacity duration-300 animate-in fade-in">
                    {/* Stage Description */}
                    <text
                      x={cx}
                      y={midY - 11}
                      textAnchor="middle"
                      fill="#FFFFFF"
                      className="font-bold text-xs sm:text-sm select-none"
                      style={{
                        fontSize: idx >= 3 ? '12.5px' : '13.5px',
                        textShadow: '0 1px 2px rgba(0,0,0,0.35)',
                      }}
                    >
                      {stage.shortName}
                    </text>

                    {/* Number of people */}
                    <text
                      x={cx}
                      y={midY + 14}
                      textAnchor="middle"
                      fill="#FFFFFF"
                      className="font-extrabold select-none tracking-tight"
                      style={{
                        fontSize: idx === 0 ? '24px' : idx === 4 ? '19px' : '22px',
                        textShadow: '0 1px 3px rgba(0,0,0,0.35)',
                      }}
                    >
                      {formatNumber(stage.count, showDecimals)}
                    </text>
                  </g>
                ) : (
                  // Locked stage: Gray block with "Fase X : [Descrizione]"
                  <g pointerEvents="none">
                    <text
                      x={cx}
                      y={isNextToUnlock ? midY - 6 : midY}
                      textAnchor="middle"
                      fill={isNextToUnlock ? '#334155' : '#64748B'}
                      className="font-bold select-none tracking-tight"
                      style={{
                        fontSize: idx >= 3 ? '12px' : '13px',
                      }}
                    >
                      {LOCKED_LABELS[stage.level] || stage.name}
                    </text>
                    {isNextToUnlock && (
                      <text
                        x={cx}
                        y={midY + 14}
                        textAnchor="middle"
                        fill="#0284C7"
                        className="font-bold select-none text-[11px]"
                      >
                        (Clicca per scoprire)
                      </text>
                    )}
                  </g>
                )}

                {/* Conversion Badge on the right edge (only when revealed) */}
                {idx > 0 && isRevealed && (
                  <g pointerEvents="none" className="transition-opacity duration-300 animate-in fade-in">
                    <rect
                      x={x2 + 16}
                      y={midY - 14}
                      width={96}
                      height={28}
                      rx={6}
                      fill="#FFFFFF"
                      stroke="#E2E8F0"
                      strokeWidth="1"
                      className="filter drop-shadow-2xs"
                    />
                    <text
                      x={x2 + 64}
                      y={midY + 4}
                      textAnchor="middle"
                      fill={stage.accentColor}
                      className="font-extrabold text-[12px] select-none"
                    >
                      {formatPercentage(stage.rateFromPrevious)}
                    </text>
                  </g>
                )}
              </g>
            );
          })}

          {/* Bifurcation tree lines from Stage 5 bottom (shown only when Chiusura is revealed) */}
          {isFinalRevealed && (
            <g className="transition-opacity duration-500 animate-in fade-in">
              {/* Center stem */}
              <line
                x1={cx}
                y1={412}
                x2={cx}
                y2={428}
                stroke="#EA580C"
                strokeWidth="2.5"
                strokeDasharray="4 2"
              />

              {/* Left branch curve to Nuovi Clienti (target x=270, y=470) */}
              <path
                d={`M ${cx} 428 C ${cx} 450, 270 445, 270 470`}
                fill="none"
                stroke="#FF6B00"
                strokeWidth="2.5"
                strokeDasharray="4 2"
              />
              {/* Branch marker left (Orange) */}
              <circle cx={270} cy={470} r="4" fill="#FF6B00" />

              {/* Right branch curve to Nuovi Collaboratori (target x=590, y=470) */}
              <path
                d={`M ${cx} 428 C ${cx} 450, 590 445, 590 470`}
                fill="none"
                stroke="#0284C7"
                strokeWidth="2.5"
                strokeDasharray="4 2"
              />
              {/* Branch marker right (Blue) */}
              <circle cx={590} cy={470} r="4" fill="#0284C7" />
            </g>
          )}
        </svg>
      </div>

      {/* Nuovi Clienti e Nuovi Collaboratori (mostrati solo al click di Chiusura) */}
      {isFinalRevealed && (
        <div className="mt-2 pt-2 transition-all duration-500 animate-in fade-in slide-in-from-bottom-2">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 max-w-2xl mx-auto">
            {/* Card: Nuovi Clienti (Arancio) */}
            <div className="bg-gradient-to-br from-[#FFF7ED] via-white to-[#FFEDD5] rounded-2xl border-2 border-[#FF6B00] p-4.5 shadow-xs">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#FF6B00] text-white flex items-center justify-center font-bold shrink-0">
                  <UserCheck className="w-5 h-5" />
                </div>
                <div className="flex items-baseline gap-2.5 flex-wrap">
                  <h3 className="text-base sm:text-lg font-extrabold text-slate-900 leading-tight">
                    Nuovi Clienti:
                  </h3>
                  <span className="text-2xl sm:text-3xl font-black text-[#FF6B00] tracking-tight">
                    {formatNumber(calculation.outcomes.clienti.count, showDecimals)}
                  </span>
                </div>
              </div>
            </div>

            {/* Card: Nuovi Collaboratori (Blu) */}
            <div className="bg-gradient-to-br from-[#F0F9FF] via-white to-[#E0F2FE] rounded-2xl border-2 border-[#0284C7] p-4.5 shadow-xs">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#0284C7] text-white flex items-center justify-center font-bold shrink-0">
                  <Briefcase className="w-5 h-5" />
                </div>
                <div className="flex items-baseline gap-2.5 flex-wrap">
                  <h3 className="text-base sm:text-lg font-extrabold text-slate-900 leading-tight">
                    Nuovi Collaboratori:
                  </h3>
                  <span className="text-2xl sm:text-3xl font-black text-[#0284C7] tracking-tight">
                    {formatNumber(calculation.outcomes.collaboratori.count, showDecimals)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
