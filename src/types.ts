export interface FunnelStage {
  id: string;
  level: number;
  name: string;
  shortName: string;
  formulaLabel: string;
  rateFromPrevious: number; // e.g. 0.8 for 80%
  rateFromStart: number; // e.g. 0.8, 0.4, 0.2, 0.1
  count: number;
  dropOff: number;
  gradientStart: string;
  gradientEnd: string;
  accentColor: string;
  textColor: string;
  bgLight: string;
  badgeBg: string;
}

export interface FunnelOutcome {
  id: string;
  name: string;
  rateFromPhase6: number;
  rateFromStart: number;
  count: number;
  accentColor: string;
  bgGradient: string;
  borderLight: string;
  textColor: string;
  formulaLabel: string;
}

export interface FunnelCalculation {
  initialContacts: number;
  stages: FunnelStage[];
  outcomes: {
    clienti: FunnelOutcome;
    collaboratori: FunnelOutcome;
  };
  totalConverted: number;
  totalDropOff: number;
}
