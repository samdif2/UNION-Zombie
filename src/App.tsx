/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { Header } from './components/Header';
import { ControlPanel } from './components/ControlPanel';
import { FunnelChart } from './components/FunnelChart';
import { EarningsCards } from './components/EarningsCards';
import {
  calculateFunnel,
  calculateEarnings,
  calculateLevel1Earnings,
  calculateLevel2Earnings,
  calculateLevel3Earnings,
  calculateLevel4Earnings,
  calculateLevel5Earnings,
  formatNumber,
} from './utils/calculator';
import { CopyPlus, Trash2, CheckCheck, ArrowDown, MessageCircle } from 'lucide-react';

export default function App() {
  const [initialContacts, setInitialContacts] = useState<number>(500);
  const [showIntroMessage, setShowIntroMessage] = useState<boolean>(false);
  const [showFunnel, setShowFunnel] = useState<boolean>(false);
  const [revealedLevel, setRevealedLevel] = useState<number>(1);
  const [showLevel1, setShowLevel1] = useState<boolean>(false);
  const [showLevel2, setShowLevel2] = useState<boolean>(false);
  const [showLevel3, setShowLevel3] = useState<boolean>(false);
  const [showLevel4, setShowLevel4] = useState<boolean>(false);
  const [showLevel5, setShowLevel5] = useState<boolean>(false);

  // Instant calculation recalculating immediately upon any input change
  const calculation = useMemo(() => {
    return calculateFunnel(initialContacts);
  }, [initialContacts]);

  // Guadagni del Funnel Base
  const baseEarnings = useMemo(() => {
    return calculateEarnings(
      calculation.outcomes.clienti.count,
      calculation.outcomes.collaboratori.count
    );
  }, [calculation]);

  // Calcolo per il Livello 1:
  // (Nuovi collaboratori funnel precedente / 3 arrotondato per eccesso) * (Numero contatti in Rubrica)
  const prevCollaboratorsBase = calculation.outcomes.collaboratori.count;
  const activeCollaboratorsL1 = Math.ceil(prevCollaboratorsBase / 3);
  const level1Contacts = activeCollaboratorsL1 * initialContacts;

  const level1Calculation = useMemo(() => {
    return calculateFunnel(level1Contacts);
  }, [level1Contacts]);

  const level1Earnings = useMemo(() => {
    return calculateLevel1Earnings(
      level1Calculation.outcomes.clienti.count,
      level1Calculation.outcomes.collaboratori.count
    );
  }, [level1Calculation]);

  const cumulativeLevel1UnaTantum = baseEarnings.unaTantum + level1Earnings.unaTantum;
  const cumulativeLevel1Ricorrente = baseEarnings.ricorrente + level1Earnings.ricorrente;

  // Calcolo per il Livello 2:
  const prevCollaboratorsL1 = level1Calculation.outcomes.collaboratori.count;
  const activeCollaboratorsL2 = Math.ceil(prevCollaboratorsL1 / 3);
  const level2Contacts = activeCollaboratorsL2 * initialContacts;

  const level2Calculation = useMemo(() => {
    return calculateFunnel(level2Contacts);
  }, [level2Contacts]);

  const level2Earnings = useMemo(() => {
    return calculateLevel2Earnings(
      level2Calculation.outcomes.clienti.count,
      level2Calculation.outcomes.collaboratori.count
    );
  }, [level2Calculation]);

  const cumulativeLevel2UnaTantum =
    cumulativeLevel1UnaTantum + level2Earnings.unaTantum;
  const cumulativeLevel2Ricorrente =
    cumulativeLevel1Ricorrente + level2Earnings.ricorrente;

  // Calcolo per il Livello 3:
  const prevCollaboratorsL2 = level2Calculation.outcomes.collaboratori.count;
  const activeCollaboratorsL3 = Math.ceil(prevCollaboratorsL2 / 3);
  const level3Contacts = activeCollaboratorsL3 * initialContacts;

  const level3Calculation = useMemo(() => {
    return calculateFunnel(level3Contacts);
  }, [level3Contacts]);

  const level3Earnings = useMemo(() => {
    return calculateLevel3Earnings(
      level3Calculation.outcomes.clienti.count,
      level3Calculation.outcomes.collaboratori.count
    );
  }, [level3Calculation]);

  const cumulativeLevel3UnaTantum =
    cumulativeLevel2UnaTantum + level3Earnings.unaTantum;
  const cumulativeLevel3Ricorrente =
    cumulativeLevel2Ricorrente + level3Earnings.ricorrente;

  // Calcolo per il Livello 4:
  // (Nuovi collaboratori livello 3 / 3 arrotondato per eccesso) * (Numero contatti in Rubrica)
  const prevCollaboratorsL3 = level3Calculation.outcomes.collaboratori.count;
  const activeCollaboratorsL4 = Math.ceil(prevCollaboratorsL3 / 3);
  const level4Contacts = activeCollaboratorsL4 * initialContacts;

  const level4Calculation = useMemo(() => {
    return calculateFunnel(level4Contacts);
  }, [level4Contacts]);

  const level4Earnings = useMemo(() => {
    return calculateLevel4Earnings(
      level4Calculation.outcomes.clienti.count,
      level4Calculation.outcomes.collaboratori.count
    );
  }, [level4Calculation]);

  const cumulativeLevel4UnaTantum =
    cumulativeLevel3UnaTantum + level4Earnings.unaTantum;
  const cumulativeLevel4Ricorrente =
    cumulativeLevel3Ricorrente + level4Earnings.ricorrente;

  // Calcolo per il Livello 5:
  // (Nuovi collaboratori livello 4 / 3 arrotondato per eccesso) * (Numero contatti in Rubrica)
  const prevCollaboratorsL4 = level4Calculation.outcomes.collaboratori.count;
  const activeCollaboratorsL5 = Math.ceil(prevCollaboratorsL4 / 3);
  const level5Contacts = activeCollaboratorsL5 * initialContacts;

  const level5Calculation = useMemo(() => {
    return calculateFunnel(level5Contacts);
  }, [level5Contacts]);

  const level5Earnings = useMemo(() => {
    return calculateLevel5Earnings(
      level5Calculation.outcomes.clienti.count,
      level5Calculation.outcomes.collaboratori.count
    );
  }, [level5Calculation]);

  const cumulativeLevel5UnaTantum =
    cumulativeLevel4UnaTantum + level5Earnings.unaTantum;
  const cumulativeLevel5Ricorrente =
    cumulativeLevel4Ricorrente + level5Earnings.ricorrente;

  const handleResetAll = () => {
    setInitialContacts(500);
    setShowIntroMessage(false);
    setShowFunnel(false);
    setRevealedLevel(1);
    setShowLevel1(false);
    setShowLevel2(false);
    setShowLevel3(false);
    setShowLevel4(false);
    setShowLevel5(false);
  };

  const handleRevealStage = (level: number) => {
    setRevealedLevel(level);
  };

  const handleDeleteLevel1 = () => {
    setShowLevel1(false);
    setShowLevel2(false);
    setShowLevel3(false);
    setShowLevel4(false);
    setShowLevel5(false);
  };

  const handleDeleteLevel2 = () => {
    setShowLevel2(false);
    setShowLevel3(false);
    setShowLevel4(false);
    setShowLevel5(false);
  };

  const handleDeleteLevel3 = () => {
    setShowLevel3(false);
    setShowLevel4(false);
    setShowLevel5(false);
  };

  const handleDeleteLevel4 = () => {
    setShowLevel4(false);
    setShowLevel5(false);
  };

  const handleDeleteLevel5 = () => {
    setShowLevel5(false);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-800 flex flex-col font-sans">
      {/* Top Header */}
      <Header onReset={handleResetAll} />

      {/* Main Content Area */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 space-y-6 animate-in fade-in duration-300">
        {/* Obiettivo della Strategia */}
        <div className="bg-white rounded-2xl border border-slate-200/90 px-5 py-5 sm:px-7 sm:py-6 shadow-sm text-center">
          <p className="text-lg sm:text-xl md:text-2xl font-extrabold text-slate-900 leading-snug tracking-tight">
            L&apos;obiettivo di questa strategia è parlare <span className="text-[#FF6B00]">SOLO</span> con persone che sono curiose di saperne di più.
          </p>
        </div>

        {/* Tasto Invia messaggio WhatsApp (mostrato prima del primo messaggio e del box contatti) */}
        {!showIntroMessage && (
          <div className="flex justify-center pt-2 transition-all duration-300 animate-in fade-in">
            <button
              type="button"
              onClick={() => setShowIntroMessage(true)}
              className="inline-flex items-center gap-2.5 px-7 py-4 text-base sm:text-lg font-extrabold text-white bg-[#22C55E] hover:bg-[#16A34A] rounded-2xl shadow-md hover:shadow-lg transition-all cursor-pointer transform hover:-translate-y-0.5 active:translate-y-0"
            >
              <MessageCircle className="w-5 h-5" />
              <span>Invia messaggio WhatsApp</span>
            </button>
          </div>
        )}

        {/* Riquadro Messaggio WhatsApp Iniziale e Controlli Iniziali (visibili dopo il clic) */}
        {showIntroMessage && (
          <div className="space-y-6 transition-all duration-500 animate-in fade-in slide-in-from-bottom-3">
            {/* Riquadro Messaggio WhatsApp Iniziale */}
            <div className="bg-[#EFEAE2] rounded-2xl border border-slate-200/90 p-5 sm:p-6 shadow-sm">
              <div className="flex items-center gap-2.5 pb-3 mb-3 border-b border-slate-300/60">
                <div className="w-8 h-8 rounded-full bg-[#22C55E] text-white flex items-center justify-center font-bold text-xs shadow-2xs">
                  M
                </div>
                <span className="text-slate-800 font-bold text-sm sm:text-base">
                  Messaggio WhatsApp — Marco
                </span>
              </div>
              <div className="flex justify-end">
                <div className="w-full sm:max-w-2xl bg-[#D9FDD3] rounded-2xl rounded-tr-xs px-5 py-4 sm:px-6 sm:py-5 shadow-xs border border-[#C5F3BD]">
                  <p className="text-xl sm:text-2xl font-bold text-slate-900 leading-relaxed whitespace-pre-line">
                    Ciao Marco, spero tutto bene.{'\n'}Posso chiederti una cosa ?
                  </p>
                  <div className="flex items-center justify-end gap-1.5 mt-2 text-xs text-slate-500 font-semibold">
                    <span>WhatsApp</span>
                    <CheckCheck className="w-4 h-4 text-[#53BDEB]" />
                  </div>
                </div>
              </div>
            </div>

            {/* Controlli Iniziali: Contatti Iniziali in Rubrica */}
            <ControlPanel
              initialContacts={initialContacts}
              onChangeContacts={setInitialContacts}
              minContacts={50}
              maxContacts={1000}
            />

            {/* Pulsante per mostrare il Funnel (non mostrato all'inizio) */}
            {!showFunnel && (
              <div className="flex justify-center pt-2 transition-all duration-300 animate-in fade-in">
                <button
                  type="button"
                  onClick={() => setShowFunnel(true)}
                  className="inline-flex items-center gap-2 px-7 py-3.5 text-base sm:text-lg font-extrabold text-white bg-gradient-to-r from-[#00A8E8] via-[#0284C7] to-[#FF6B00] hover:opacity-95 rounded-2xl shadow-md hover:shadow-lg transition-all cursor-pointer transform hover:-translate-y-0.5 active:translate-y-0"
                >
                  <span>Mostra Funnel</span>
                  <ArrowDown className="w-5 h-5" />
                </button>
              </div>
            )}
          </div>
        )}

        {/* Sezione Funnel (visibile dopo il click su Mostra Funnel) */}
        {showIntroMessage && showFunnel && (
          <div className="space-y-6 transition-all duration-500 animate-in fade-in slide-in-from-bottom-4">
            {/* Funnel di Conversione Base con riquadri economici a destra (visuale orizzontale) */}
            <div className="flex flex-col md:flex-row landscape:flex-row items-stretch gap-4 sm:gap-5">
              <div className="flex-1 min-w-0">
                <FunnelChart
                  calculation={calculation}
                  showDecimals={false}
                  revealedLevel={revealedLevel}
                  onRevealStage={handleRevealStage}
                  showMessageIcons={true}
                />
              </div>

              {/* Riquadri Economici a destra del funnel: visibili quando tutti i passaggi sono terminati */}
              {revealedLevel >= 5 && (
                <div className="w-full md:w-64 lg:w-72 shrink-0 flex flex-col justify-end pb-0 md:pb-6 landscape:pb-6 gap-3 sm:gap-4 transition-all duration-500 animate-in fade-in slide-in-from-right-3">
                  <EarningsCards
                    unaTantum={baseEarnings.unaTantum}
                    ricorrente={baseEarnings.ricorrente}
                  />
                </div>
              )}
            </div>

            {/* Pulsante Duplica al livello 1 */}
            {revealedLevel >= 5 && !showLevel1 && (
              <div className="flex justify-center pt-2 transition-all duration-300 animate-in fade-in">
                <button
                  type="button"
                  onClick={() => setShowLevel1(true)}
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm sm:text-base font-extrabold text-white bg-gradient-to-r from-[#00A8E8] via-[#0284C7] to-[#FF6B00] hover:opacity-95 rounded-2xl shadow-md hover:shadow-lg transition-all cursor-pointer transform hover:-translate-y-0.5 active:translate-y-0"
                >
                  <CopyPlus className="w-5 h-5" />
                  <span>Duplica al livello 1</span>
                </button>
              </div>
            )}

            {/* Sezione Livello 1 (tutto visibile) */}
            {revealedLevel >= 5 && showLevel1 && (
              <div className="pt-6 border-t-2 border-dashed border-slate-200 space-y-6 transition-all duration-500 animate-in fade-in slide-in-from-bottom-4">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/90 shadow-sm">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#FF6B00]" />
                      <h3 className="text-xl font-extrabold text-slate-900 tracking-tight">
                        Livello 1
                      </h3>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 mt-1 font-medium">
                      1 Collaboratore su 3 farà la stessa cosa. ({activeCollaboratorsL1} × {initialContacts} = {formatNumber(level1Contacts)})
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleDeleteLevel1}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-rose-600 hover:text-rose-700 bg-rose-50 hover:bg-rose-100 rounded-xl border border-rose-200 transition-colors cursor-pointer self-start sm:self-auto shrink-0"
                    title="Cancella questo funnel e torna al tasto Duplica al livello 1"
                  >
                    <Trash2 className="w-4 h-4" />
                    <span>Cancella Livello 1</span>
                  </button>
                </div>

                <div className="flex flex-col md:flex-row landscape:flex-row items-stretch gap-4 sm:gap-5">
                  <div className="flex-1 min-w-0">
                    <FunnelChart
                      calculation={level1Calculation}
                      showDecimals={false}
                      revealedLevel={5}
                      onRevealStage={() => {}}
                    />
                  </div>

                  <div className="w-full md:w-64 lg:w-72 shrink-0 flex flex-col justify-end pb-0 md:pb-6 landscape:pb-6 gap-3 sm:gap-4 transition-all duration-500 animate-in fade-in slide-in-from-right-3">
                    <EarningsCards
                      unaTantum={cumulativeLevel1UnaTantum}
                      ricorrente={cumulativeLevel1Ricorrente}
                      levelOnlyUnaTantum={level1Earnings.unaTantum}
                      levelOnlyRicorrente={level1Earnings.ricorrente}
                      levelLabel="Livello 1"
                    />
                  </div>
                </div>

                {/* Pulsante Duplica al livello 2 */}
                {!showLevel2 && (
                  <div className="flex justify-center pt-2 transition-all duration-300 animate-in fade-in">
                    <button
                      type="button"
                      onClick={() => setShowLevel2(true)}
                      className="inline-flex items-center gap-2 px-6 py-3.5 text-sm sm:text-base font-extrabold text-white bg-gradient-to-r from-[#0284C7] via-[#2563EB] to-[#FF6B00] hover:opacity-95 rounded-2xl shadow-md hover:shadow-lg transition-all cursor-pointer transform hover:-translate-y-0.5 active:translate-y-0"
                    >
                      <CopyPlus className="w-5 h-5" />
                      <span>Duplica al livello 2</span>
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Sezione Livello 2 (tutto visibile) */}
            {revealedLevel >= 5 && showLevel1 && showLevel2 && (
              <div className="pt-6 border-t-2 border-dashed border-slate-200 space-y-6 transition-all duration-500 animate-in fade-in slide-in-from-bottom-4">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/90 shadow-sm">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#2563EB]" />
                      <h3 className="text-xl font-extrabold text-slate-900 tracking-tight">
                        Livello 2
                      </h3>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 mt-1 font-medium">
                      1 Collaboratore su 3 farà la stessa cosa. ({activeCollaboratorsL2} × {initialContacts} = {formatNumber(level2Contacts)})
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleDeleteLevel2}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-rose-600 hover:text-rose-700 bg-rose-50 hover:bg-rose-100 rounded-xl border border-rose-200 transition-colors cursor-pointer self-start sm:self-auto shrink-0"
                    title="Cancella questo funnel e torna al tasto Duplica al livello 2"
                  >
                    <Trash2 className="w-4 h-4" />
                    <span>Cancella Livello 2</span>
                  </button>
                </div>

                <div className="flex flex-col md:flex-row landscape:flex-row items-stretch gap-4 sm:gap-5">
                  <div className="flex-1 min-w-0">
                    <FunnelChart
                      calculation={level2Calculation}
                      showDecimals={false}
                      revealedLevel={5}
                      onRevealStage={() => {}}
                    />
                  </div>

                  <div className="w-full md:w-64 lg:w-72 shrink-0 flex flex-col justify-end pb-0 md:pb-6 landscape:pb-6 gap-3 sm:gap-4 transition-all duration-500 animate-in fade-in slide-in-from-right-3">
                    <EarningsCards
                      unaTantum={cumulativeLevel2UnaTantum}
                      ricorrente={cumulativeLevel2Ricorrente}
                      levelOnlyUnaTantum={level2Earnings.unaTantum}
                      levelOnlyRicorrente={level2Earnings.ricorrente}
                      levelLabel="Livello 2"
                    />
                  </div>
                </div>

                {/* Pulsante Duplica Livello 3 */}
                {!showLevel3 && (
                  <div className="flex justify-center pt-2 transition-all duration-300 animate-in fade-in">
                    <button
                      type="button"
                      onClick={() => setShowLevel3(true)}
                      className="inline-flex items-center gap-2 px-6 py-3.5 text-sm sm:text-base font-extrabold text-white bg-gradient-to-r from-[#2563EB] via-[#1D4ED8] to-[#FF6B00] hover:opacity-95 rounded-2xl shadow-md hover:shadow-lg transition-all cursor-pointer transform hover:-translate-y-0.5 active:translate-y-0"
                    >
                      <CopyPlus className="w-5 h-5" />
                      <span>Duplica Livello 3</span>
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Sezione Livello 3 (tutto visibile) */}
            {revealedLevel >= 5 && showLevel1 && showLevel2 && showLevel3 && (
              <div className="pt-6 border-t-2 border-dashed border-slate-200 space-y-6 transition-all duration-500 animate-in fade-in slide-in-from-bottom-4">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/90 shadow-sm">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#1D4ED8]" />
                      <h3 className="text-xl font-extrabold text-slate-900 tracking-tight">
                        Livello 3
                      </h3>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 mt-1 font-medium">
                      1 Collaboratore su 3 farà la stessa cosa. ({activeCollaboratorsL3} × {initialContacts} = {formatNumber(level3Contacts)})
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleDeleteLevel3}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-rose-600 hover:text-rose-700 bg-rose-50 hover:bg-rose-100 rounded-xl border border-rose-200 transition-colors cursor-pointer self-start sm:self-auto shrink-0"
                    title="Cancella questo funnel e torna al tasto Duplica Livello 3"
                  >
                    <Trash2 className="w-4 h-4" />
                    <span>Cancella Livello 3</span>
                  </button>
                </div>

                <div className="flex flex-col md:flex-row landscape:flex-row items-stretch gap-4 sm:gap-5">
                  <div className="flex-1 min-w-0">
                    <FunnelChart
                      calculation={level3Calculation}
                      showDecimals={false}
                      revealedLevel={5}
                      onRevealStage={() => {}}
                    />
                  </div>

                  <div className="w-full md:w-64 lg:w-72 shrink-0 flex flex-col justify-end pb-0 md:pb-6 landscape:pb-6 gap-3 sm:gap-4 transition-all duration-500 animate-in fade-in slide-in-from-right-3">
                    <EarningsCards
                      unaTantum={cumulativeLevel3UnaTantum}
                      ricorrente={cumulativeLevel3Ricorrente}
                      levelOnlyUnaTantum={level3Earnings.unaTantum}
                      levelOnlyRicorrente={level3Earnings.ricorrente}
                      levelLabel="Livello 3"
                    />
                  </div>
                </div>

                {/* Pulsante Duplica Livello 4 */}
                {!showLevel4 && (
                  <div className="flex justify-center pt-2 transition-all duration-300 animate-in fade-in">
                    <button
                      type="button"
                      onClick={() => setShowLevel4(true)}
                      className="inline-flex items-center gap-2 px-6 py-3.5 text-sm sm:text-base font-extrabold text-white bg-gradient-to-r from-[#1D4ED8] via-[#4F46E5] to-[#FF6B00] hover:opacity-95 rounded-2xl shadow-md hover:shadow-lg transition-all cursor-pointer transform hover:-translate-y-0.5 active:translate-y-0"
                    >
                      <CopyPlus className="w-5 h-5" />
                      <span>Duplica Livello 4</span>
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Sezione Livello 4 (tutto visibile) */}
            {revealedLevel >= 5 && showLevel1 && showLevel2 && showLevel3 && showLevel4 && (
              <div className="pt-6 border-t-2 border-dashed border-slate-200 space-y-6 transition-all duration-500 animate-in fade-in slide-in-from-bottom-4">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/90 shadow-sm">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#4F46E5]" />
                      <h3 className="text-xl font-extrabold text-slate-900 tracking-tight">
                        Livello 4
                      </h3>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 mt-1 font-medium">
                      1 Collaboratore su 3 farà la stessa cosa. ({activeCollaboratorsL4} × {initialContacts} = {formatNumber(level4Contacts)})
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleDeleteLevel4}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-rose-600 hover:text-rose-700 bg-rose-50 hover:bg-rose-100 rounded-xl border border-rose-200 transition-colors cursor-pointer self-start sm:self-auto shrink-0"
                    title="Cancella questo funnel e torna al tasto Duplica Livello 4"
                  >
                    <Trash2 className="w-4 h-4" />
                    <span>Cancella Livello 4</span>
                  </button>
                </div>

                <div className="flex flex-col md:flex-row landscape:flex-row items-stretch gap-4 sm:gap-5">
                  <div className="flex-1 min-w-0">
                    <FunnelChart
                      calculation={level4Calculation}
                      showDecimals={false}
                      revealedLevel={5}
                      onRevealStage={() => {}}
                    />
                  </div>

                  <div className="w-full md:w-64 lg:w-72 shrink-0 flex flex-col justify-end pb-0 md:pb-6 landscape:pb-6 gap-3 sm:gap-4 transition-all duration-500 animate-in fade-in slide-in-from-right-3">
                    <EarningsCards
                      unaTantum={cumulativeLevel4UnaTantum}
                      ricorrente={cumulativeLevel4Ricorrente}
                      levelOnlyUnaTantum={level4Earnings.unaTantum}
                      levelOnlyRicorrente={level4Earnings.ricorrente}
                      levelLabel="Livello 4"
                    />
                  </div>
                </div>

                {/* Pulsante Duplica Livello 5 */}
                {!showLevel5 && (
                  <div className="flex justify-center pt-2 transition-all duration-300 animate-in fade-in">
                    <button
                      type="button"
                      onClick={() => setShowLevel5(true)}
                      className="inline-flex items-center gap-2 px-6 py-3.5 text-sm sm:text-base font-extrabold text-white bg-gradient-to-r from-[#4F46E5] via-[#7C3AED] to-[#FF6B00] hover:opacity-95 rounded-2xl shadow-md hover:shadow-lg transition-all cursor-pointer transform hover:-translate-y-0.5 active:translate-y-0"
                    >
                      <CopyPlus className="w-5 h-5" />
                      <span>Duplica Livello 5</span>
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Sezione Livello 5 (tutto visibile) */}
            {revealedLevel >= 5 && showLevel1 && showLevel2 && showLevel3 && showLevel4 && showLevel5 && (
              <div className="pt-6 border-t-2 border-dashed border-slate-200 space-y-6 transition-all duration-500 animate-in fade-in slide-in-from-bottom-4">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/90 shadow-sm">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#7C3AED]" />
                      <h3 className="text-xl font-extrabold text-slate-900 tracking-tight">
                        Livello 5
                      </h3>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 mt-1 font-medium">
                      1 Collaboratore su 3 farà la stessa cosa. ({activeCollaboratorsL5} × {initialContacts} = {formatNumber(level5Contacts)})
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleDeleteLevel5}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-rose-600 hover:text-rose-700 bg-rose-50 hover:bg-rose-100 rounded-xl border border-rose-200 transition-colors cursor-pointer self-start sm:self-auto shrink-0"
                    title="Cancella questo funnel e torna al tasto Duplica Livello 5"
                  >
                    <Trash2 className="w-4 h-4" />
                    <span>Cancella Livello 5</span>
                  </button>
                </div>

                <div className="flex flex-col md:flex-row landscape:flex-row items-stretch gap-4 sm:gap-5">
                  <div className="flex-1 min-w-0">
                    <FunnelChart
                      calculation={level5Calculation}
                      showDecimals={false}
                      revealedLevel={5}
                      onRevealStage={() => {}}
                    />
                  </div>

                  <div className="w-full md:w-64 lg:w-72 shrink-0 flex flex-col justify-end pb-0 md:pb-6 landscape:pb-6 gap-3 sm:gap-4 transition-all duration-500 animate-in fade-in slide-in-from-right-3">
                    <EarningsCards
                      unaTantum={cumulativeLevel5UnaTantum}
                      ricorrente={cumulativeLevel5Ricorrente}
                      levelOnlyUnaTantum={level5Earnings.unaTantum}
                      levelOnlyRicorrente={level5Earnings.ricorrente}
                      levelLabel="Livello 5"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
