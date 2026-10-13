import { FunnelCalculation, FunnelOutcome, FunnelStage } from '../types';

export function calculateFunnel(n: number): FunnelCalculation {
  const safeN = Math.max(0, isNaN(n) ? 0 : n);

  const stage1Count = safeN;
  const stage2Count = stage1Count * 0.80; // 80% response rate
  const stage3Count = stage2Count * 0.50; // 50% conversion
  const stage4Count = stage3Count * 0.50; // 50% conversion
  const stage5Count = stage4Count * 0.50; // 50% conversion

  const clientiCount = stage5Count * 0.70; // 70% of Stage 6
  const collaboratoriCount = stage5Count * 0.30; // 30% of Stage 6

  const stages: FunnelStage[] = [
    {
      id: 'contatti',
      level: 1,
      name: 'Invio Messaggio/chiamata',
      shortName: 'Invio Messaggio/chiamata',
      formulaLabel: 'N',
      rateFromPrevious: 1.0,
      rateFromStart: 1.0,
      count: stage1Count,
      dropOff: 0,
      gradientStart: '#38BDF8', // Azzurro Chiaro
      gradientEnd: '#00A8E8',
      accentColor: '#00A8E8',
      textColor: '#0369A1',
      bgLight: '#F0F9FF',
      badgeBg: '#E0F2FE',
    },
    {
      id: 'fase1_2',
      level: 2,
      name: 'Invio Video intro',
      shortName: 'Invio Video intro',
      formulaLabel: 'N × 80%',
      rateFromPrevious: 0.80,
      rateFromStart: 0.80,
      count: stage2Count,
      dropOff: stage1Count - stage2Count,
      gradientStart: '#00A8E8', // Azzurro Intenso
      gradientEnd: '#0284C7',
      accentColor: '#0284C7',
      textColor: '#075985',
      bgLight: '#E0F2FE',
      badgeBg: '#BAE6FD',
    },
    {
      id: 'fase3_4',
      level: 3,
      name: 'Invio Video 2 / Presentazione',
      shortName: 'Invio Video 2 / Presentazione',
      formulaLabel: '80% × 50%',
      rateFromPrevious: 0.50,
      rateFromStart: 0.40,
      count: stage3Count,
      dropOff: stage2Count - stage3Count,
      gradientStart: '#2563EB', // Blu Oltremare
      gradientEnd: '#1D4ED8',
      accentColor: '#1D4ED8',
      textColor: '#1E40AF',
      bgLight: '#EFF6FF',
      badgeBg: '#DBEAFE',
    },
    {
      id: 'fase5',
      level: 4,
      name: 'Follow UP',
      shortName: 'Follow UP',
      formulaLabel: '50%',
      rateFromPrevious: 0.50,
      rateFromStart: 0.20,
      count: stage4Count,
      dropOff: stage3Count - stage4Count,
      gradientStart: '#FB923C', // Arancio Chiaro
      gradientEnd: '#F97316',
      accentColor: '#F97316',
      textColor: '#C2410C',
      bgLight: '#FFF7ED',
      badgeBg: '#FFEDD5',
    },
    {
      id: 'fase6',
      level: 5,
      name: 'Chiusura',
      shortName: 'Chiusura',
      formulaLabel: '50%',
      rateFromPrevious: 0.50,
      rateFromStart: 0.10,
      count: stage5Count,
      dropOff: stage4Count - stage5Count,
      gradientStart: '#FF6B00', // Arancio Intenso UNION
      gradientEnd: '#EA580C',
      accentColor: '#EA580C',
      textColor: '#9A3412',
      bgLight: '#FFF1EE',
      badgeBg: '#FED7AA',
    },
  ];

  const outcomes: { clienti: FunnelOutcome; collaboratori: FunnelOutcome } = {
    clienti: {
      id: 'nuovi_clienti',
      name: 'Nuovi Clienti',
      rateFromPhase6: 0.70,
      rateFromStart: 0.07,
      count: clientiCount,
      accentColor: '#FF6B00',
      bgGradient: 'from-[#FFF7ED] to-[#FFEDD5]',
      borderLight: 'border-[#FDBA74]',
      textColor: '#9A3412',
      formulaLabel: '70% di Fase 6',
    },
    collaboratori: {
      id: 'nuovi_collaboratori',
      name: 'Nuovi Collaboratori',
      rateFromPhase6: 0.30,
      rateFromStart: 0.03,
      count: collaboratoriCount,
      accentColor: '#EA580C',
      bgGradient: 'from-[#FFF1EE] to-[#FFEDD5]',
      borderLight: 'border-[#FB923C]',
      textColor: '#7C2D12',
      formulaLabel: '30% di Fase 6',
    },
  };

  return {
    initialContacts: safeN,
    stages,
    outcomes,
    totalConverted: clientiCount + collaboratoriCount,
    totalDropOff: safeN - stage5Count,
  };
}

export function formatNumber(val: number, showDecimals: boolean = false): string {
  if (showDecimals) {
    const fixed = Math.abs(val).toFixed(1).split('.');
    const integerPart = fixed[0].replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    const sign = val < 0 ? '-' : '';
    return `${sign}${integerPart},${fixed[1]}`;
  }
  const rounded = Math.round(val);
  const sign = rounded < 0 ? '-' : '';
  const numStr = Math.abs(rounded).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return `${sign}${numStr}`;
}

export function formatPercentage(val: number): string {
  const percent = val * 100;
  return Number.isInteger(percent)
    ? `${percent}%`
    : `${percent.toLocaleString('it-IT', { minimumFractionDigits: 1, maximumFractionDigits: 1 })}%`;
}

export function calculateEarnings(clienti: number, collaboratori: number) {
  const unaTantum = (clienti * 25) + (clienti * 25) + (collaboratori * 50) + (collaboratori * 12.50);
  const ricorrente = ((clienti * 2) * 0.50) + (collaboratori * 1) + (collaboratori * 0.50);
  return { unaTantum, ricorrente };
}

export function calculateLevel1Earnings(clienti: number, collaboratori: number) {
  const unaTantum = (clienti * 7.50) + (clienti * 7.50) + (collaboratori * 15) + (collaboratori * 7.50);
  const ricorrente = ((clienti * 2) * 0.50) + (collaboratori * 1) + (collaboratori * 0.50);
  return { unaTantum, ricorrente };
}

export function calculateLevel2Earnings(clienti: number, collaboratori: number) {
  const unaTantum = (clienti * 2.50) + (clienti * 2.50) + (collaboratori * 5) + (collaboratori * 2.50);
  const ricorrente = ((clienti * 2) * 0.50) + (collaboratori * 1) + (collaboratori * 0.50);
  return { unaTantum, ricorrente };
}

export function calculateLevel3Earnings(clienti: number, collaboratori: number) {
  const unaTantum = (clienti * 1.50) + (clienti * 1.50) + (collaboratori * 3) + (collaboratori * 1.50);
  const ricorrente = ((clienti * 2) * 0.50) + (collaboratori * 1) + (collaboratori * 0.50);
  return { unaTantum, ricorrente };
}

export function calculateLevel4Earnings(clienti: number, collaboratori: number) {
  const unaTantum = (clienti * 1.25) + (clienti * 1.25) + (collaboratori * 2.50) + (collaboratori * 1.25);
  const ricorrente = ((clienti * 2) * 0.50) + (collaboratori * 1) + (collaboratori * 0.50);
  return { unaTantum, ricorrente };
}

export function calculateLevel5Earnings(clienti: number, collaboratori: number) {
  const unaTantum = (clienti * 1.25) + (clienti * 1.25) + (collaboratori * 2.50) + (collaboratori * 1.25);
  const ricorrente = ((clienti * 2) * 0.50) + (collaboratori * 1) + (collaboratori * 0.50);
  return { unaTantum, ricorrente };
}

export function formatCurrency(amount: number): string {
  const parts = Math.abs(amount).toFixed(2).split('.');
  const integerPart = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  const decimalPart = parts[1];
  const sign = amount < 0 ? '-' : '';
  return `€ ${sign}${integerPart},${decimalPart}`;
}

export function generateSummaryText(calc: FunnelCalculation, showDecimals: boolean = false): string {
  const fmt = (v: number) => formatNumber(v, showDecimals);
  return [
    `UNION — FUNNEL DI CONVERSIONE`,
    `----------------------------------------`,
    `Invio Messaggio/chiamata: ${fmt(calc.stages[0].count)} (Base)`,
    `Invio Video intro: ${fmt(calc.stages[1].count)} (80% passaggio)`,
    `Invio Video 2 / Presentazione: ${fmt(calc.stages[2].count)} (50% passaggio)`,
    `Follow UP: ${fmt(calc.stages[3].count)} (50% passaggio)`,
    `Chiusura: ${fmt(calc.stages[4].count)} (50% passaggio)`,
    `----------------------------------------`,
    `ESITI FINALI:`,
    `• Nuovi Clienti (70%): ${fmt(calc.outcomes.clienti.count)}`,
    `• Nuovi Collaboratori (30%): ${fmt(calc.outcomes.collaboratori.count)}`,
    `• Totale Conversioni: ${fmt(calc.totalConverted)}`,
  ].join('\n');
}
