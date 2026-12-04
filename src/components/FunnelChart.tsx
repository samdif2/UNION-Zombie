import React, { useState } from 'react';
import { FunnelCalculation } from '../types';
import { formatNumber, formatPercentage } from '../utils/calculator';
import { UserCheck, Briefcase, MessageCircle, X, CheckCheck } from 'lucide-react';

interface FunnelChartProps {
  calculation: FunnelCalculation;
  showDecimals?: boolean;
  revealedLevel: number;
  onRevealStage: (level: number) => void;
  showMessageIcons?: boolean;
}

// Geometric coordinates for each trapezoid layer in SVG (860x485 coordinate space)
const STAGE_GEOMETRY = [
  { topY: 15, bottomY: 88, topW: 580, bottomW: 480 },  // Level 1: Saluto
  { topY: 96, bottomY: 169, topW: 470, bottomW: 380 }, // Level 2: Domanda
  { topY: 177, bottomY: 250, topW: 370, bottomW: 280 }, // Level 3: F.U.+Presentazione
  { topY: 258, bottomY: 331, topW: 270, bottomW: 190 }, // Level 4: Verifica
  { topY: 339, bottomY: 412, topW: 180, bottomW: 110 }, // Level 5: Chiusura
];

// Locked stage display labels
const LOCKED_LABELS: Record<number, string> = {
  2: 'Fase 2 : Domanda',
  3: 'Fase 3 : F.U.+Presentazione',
  4: 'Fase 4 : Verifica',
  5: 'Fase 5 : Chiusura',
};

// WhatsApp popup messages for steps 1, 2, 3 and 4
const STAGE_MESSAGES: Record<number, { title: string; text: string }> = {
  1: {
    title: 'Saluto',
    text: 'Ciao Marco, spero tutto bene.\nPosso chiederti una cosa ?',
  },
  2: {
    title: 'Domanda',
    text: "Se ci fosse la possibilità di ridurre tutte le spese quotidiane, Supermercato, Carburante, Amazon.., grazie a un'app gratuita, saresti curioso di sapere come funziona ?",
  },
  3: {
    title: 'F.U.+Presentazione',
    text: 'Ciao Marco! Sei riuscito a vedere quel video da 1 minuto?\n\nSe ti piace, ti va di capire come iniziare subito a risparmiare?',
  },
  4: {
    title: 'Verifica',
    text: "Ciao Marco, sei riuscito a vedere la presentazione?\n\nVisto che hanno mostrato sia la parte sul risparmio sia quella sull'opportunità di guadagno... tu a quale delle due ti senti più vicino/a in questo momento?",
  },
};

export const FunnelChart: React.FC<FunnelChartProps> = ({
  calculation,
  showDecimals = false,
  revealedLevel,
  onRevealStage,
  showMessageIcons = false,
}) => {
  const [activeMessage, setActiveMessage] = useState<{ title: string; text: string } | null>(null);
  const cx = 430; // Center X of the 860px width viewBox
  const isFinalRevealed = revealedLevel >= 5;

  const getStageFontSize = (level: number, fullText: string): string => {
    if (level === 1) return '24px';
    if (level === 2) return '22px';
    if (level === 3) {
      if (fullText.length > 24) return '16.5px';
      if (fullText.length > 21) return '18px';
      return '19.5px';
    }
    if (level === 4) {
      if (fullText.length > 15) return '16.5px';
      return '19.5px';
    }
    // level 5: Chiusura
    if (fullText.length > 15) return '14.5px';
    if (fullText.length > 12) return '16.5px';
    return '19px';
  };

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

            const formattedCount = formatNumber(stage.count, showDecimals);
            const fullText = `${stage.shortName} ${formattedCount}`;
            const stageFontSize = getStageFontSize(stage.level, fullText);
            const stageMessage = STAGE_MESSAGES[stage.level];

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
                  // Revealed stage: Label + Number side-by-side in big bold font
                  <g pointerEvents="none" className="transition-opacity duration-300 animate-in fade-in">
                    <text
                      x={cx}
                      y={midY}
                      textAnchor="middle"
                      dominantBaseline="central"
                      fill="#FFFFFF"
                      className="font-extrabold select-none tracking-tight"
                      style={{
                        fontSize: stageFontSize,
                        textShadow: '0 1px 3px rgba(0,0,0,0.35)',
                      }}
                    >
                      {stage.shortName}{' '}
                      <tspan className="font-black">{formattedCount}</tspan>
                    </text>
                  </g>
                ) : (
                  // Locked stage: Gray block with "Fase X : [Descrizione]"
                  <g pointerEvents="none">
                    <text
                      x={cx}
                      y={isNextToUnlock ? midY - 6 : midY}
                      textAnchor="middle"
                      dominantBaseline="central"
                      fill={isNextToUnlock ? '#334155' : '#64748B'}
                      className="font-bold select-none tracking-tight"
                      style={{
                        fontSize: idx >= 3 ? '12.5px' : '13.5px',
                      }}
                    >
                      {LOCKED_LABELS[stage.level] || stage.name}
                    </text>
                    {isNextToUnlock && (
                      <text
                        x={cx}
                        y={midY + 14}
                        textAnchor="middle"
                        dominantBaseline="central"
                        fill="#0284C7"
                        className="font-bold select-none text-[11px]"
                      >
                        (Clicca per scoprire)
                      </text>
                    )}
                  </g>
                )}

                {/* Left-side Message Icon only on Level 0 and ONLY when that step is opened/revealed */}
                {showMessageIcons && isRevealed && stageMessage && (
                  <g
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveMessage(stageMessage);
                    }}
                    className="cursor-pointer group transition-opacity duration-300 animate-in fade-in"
                    role="button"
                    tabIndex={0}
                    aria-label={`Apri messaggio WhatsApp per ${stage.shortName}`}
                  >
                    <rect
                      x={x1 - 56}
                      y={midY - 20}
                      width={40}
                      height={40}
                      rx={12}
                      fill="#22C55E"
                      stroke="#16A34A"
                      strokeWidth="1.2"
                      className="transition-colors group-hover:fill-[#16A34A] filter drop-shadow-xs"
                    />
                    <g transform={`translate(${x1 - 46}, ${midY - 10})`}>
                      <MessageCircle className="w-5 h-5 text-white" strokeWidth={2.2} />
                    </g>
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

      {/* Popup Messaggio WhatsApp per Step 1, 2 e 4 */}
      {activeMessage && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200"
          onClick={() => setActiveMessage(null)}
        >
          <div
            className="w-full max-w-lg rounded-3xl overflow-hidden shadow-2xl border border-slate-200 bg-[#EFEAE2] animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* WhatsApp Popup Header */}
            <div className="bg-[#075E54] text-white px-5 py-3.5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-white/20 text-white flex items-center justify-center font-bold text-sm">
                  M
                </div>
                <div>
                  <div className="font-bold text-sm sm:text-base leading-tight">
                    Marco
                  </div>
                  <div className="text-[11px] text-emerald-100 font-medium">
                    Messaggio WhatsApp • {activeMessage.title}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActiveMessage(null)}
                className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Chiudi popup"
              >
                <X className="w-4 h-4 text-white" />
              </button>
            </div>

            {/* WhatsApp Chat Body */}
            <div className="p-5 sm:p-6">
              <div className="flex justify-end">
                <div className="w-full bg-[#D9FDD3] rounded-2xl rounded-tr-xs p-4 sm:p-5 shadow-xs border border-[#C5F3BD]">
                  <p className="text-base sm:text-lg font-medium text-slate-900 leading-relaxed whitespace-pre-line">
                    {activeMessage.text}
                  </p>
                  <div className="flex items-center justify-end gap-1 mt-2 text-xs text-slate-500 font-semibold">
                    <span>WhatsApp</span>
                    <CheckCheck className="w-4 h-4 text-[#53BDEB]" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
