import React, { useState } from 'react';
import { PlayCircle, Video, ArrowRight, CheckCheck, Sparkles, Clock, UserCheck } from 'lucide-react';

interface HomePageProps {
  onNavigateToFunnel: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigateToFunnel }) => {
  // Chat progression steps:
  // 0: Initial -> button "Iniziamo"
  // 1: Message 1 -> button "Risposta"
  // 2: Message 1 + 2 ("Certo che si") -> button "Invio video intro"
  // 3: Message 1 + 2 + 3 (video) + "ATTENDERE 12/24 ore" -> button "Follow UP"
  // 4: Message 4 ("Ciao Marco! Sei riuscito...") -> button "Risposta"
  // 5: Message 5 ("Si certo") + Message 6 ("Fantastico! Ho un breve video...") + 2 avvisi -> button "Follow UP"
  // 6: Message 7 ("Ciao Marco. Un saluto veloce...") -> fine / button "Strategia"
  const [chatStep, setChatStep] = useState<number>(0);

  const processSteps = [
    '1. Invio messaggio invito o chiamata',
    '2. Invio Video intro di 1 minuto',
    '3. Invio Video di approfondimento o Presentazione',
    '4. Follow Up',
    '5. Chiusura',
  ];

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 sm:py-10 space-y-8 animate-in fade-in duration-300">
      {/* Box: Processo di Lavoro */}
      <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-sm">
        <div className="flex items-center gap-2.5 mb-5 pb-3 border-b border-slate-100">
          <div className="w-9 h-9 rounded-xl bg-[#00A8E8]/10 text-[#00A8E8] flex items-center justify-center font-bold">
            <Sparkles className="w-5 h-5 text-[#00A8E8]" />
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
            Processo di Lavoro
          </h2>
        </div>

        {/* Elenco delle 5 fasi del processo */}
        <div className="space-y-3">
          {processSteps.map((stepText, idx) => (
            <div
              key={idx}
              className="flex items-center gap-3.5 p-3 rounded-2xl bg-slate-50 border border-slate-100/80 text-slate-800 font-semibold text-sm sm:text-base hover:bg-slate-100/70 transition-colors"
            >
              <div className="w-7 h-7 rounded-lg bg-[#00A8E8] text-white flex items-center justify-center font-bold text-xs shrink-0">
                {idx + 1}
              </div>
              <span>{stepText.replace(/^\d+\.\s*/, '')}</span>
            </div>
          ))}
        </div>

        {/* Tasto Iniziamo (scompare dopo il clic) */}
        {chatStep === 0 && (
          <div className="mt-8 pt-6 border-t border-slate-100 flex justify-center">
            <button
              type="button"
              onClick={() => setChatStep(1)}
              className="px-8 py-3.5 text-base font-extrabold text-white bg-gradient-to-r from-[#00A8E8] via-[#0284C7] to-[#FF6B00] hover:opacity-95 rounded-2xl shadow-md hover:shadow-lg transition-all cursor-pointer transform hover:-translate-y-0.5 active:translate-y-0"
            >
              Iniziamo
            </button>
          </div>
        )}
      </div>

      {/* Simulazione Conversazione WhatsApp */}
      {chatStep >= 1 && (
        <div className="bg-[#EFEAE2] rounded-3xl border border-slate-200 p-5 sm:p-7 shadow-sm space-y-4 transition-all duration-500 animate-in fade-in slide-in-from-bottom-3 relative overflow-hidden">
          {/* Header barra chat WhatsApp */}
          <div className="flex items-center justify-between pb-3 mb-2 border-b border-slate-300/60 text-slate-600 text-xs font-semibold">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-slate-400/80 text-white flex items-center justify-center font-bold text-xs">
                M
              </div>
              <span className="text-slate-800 font-bold text-sm">Marco</span>
            </div>
            <span className="text-slate-500 text-[11px]">Chat WhatsApp</span>
          </div>

          {/* 1° Messaggio da parte nostra (Outbound - verde WhatsApp) */}
          <div className="flex justify-end">
            <div className="max-w-md sm:max-w-lg bg-[#D9FDD3] rounded-2xl rounded-tr-xs p-4 shadow-2xs text-slate-800 text-sm sm:text-base leading-relaxed border border-[#C5F3BD]">
              <p className="font-medium whitespace-pre-line">
                Ciao Marco, spero tutto bene!
                {'\n\n'}
                Ti scrivo perché ho trovato un modo per accumulare sconti e tagliare le spese di tutti i giorni: supermercato, benzina, Amazon, bollette...
                {'\n\n'}
                Se ci fosse un sistema semplice tramite un'app gratuita per farlo, saresti curioso di capire come funziona?
              </p>
              <div className="flex items-center justify-end gap-1 mt-1.5 text-[11px] text-slate-500 font-semibold">
                <span>10:30</span>
                <CheckCheck className="w-3.5 h-3.5 text-[#53BDEB]" />
              </div>
            </div>
          </div>

          {/* Tasto piccolo "Risposta" */}
          {chatStep === 1 && (
            <div className="flex justify-start pt-2">
              <button
                type="button"
                onClick={() => setChatStep(2)}
                className="px-4 py-2 text-xs sm:text-sm font-bold text-slate-700 bg-white hover:bg-slate-50 rounded-xl border border-slate-300 shadow-2xs hover:shadow-xs transition-all cursor-pointer"
              >
                Risposta
              </button>
            </div>
          )}

          {/* 2° Messaggio - Risposta interlocutore (Inbound - bianco) */}
          {chatStep >= 2 && (
            <div className="flex justify-start transition-all duration-300 animate-in fade-in slide-in-from-left-2">
              <div className="max-w-xs sm:max-w-sm bg-white rounded-2xl rounded-tl-xs p-3.5 shadow-2xs text-slate-800 text-sm sm:text-base font-semibold border border-slate-200">
                <p>Certo che si</p>
                <div className="flex items-center justify-end mt-1 text-[11px] text-slate-400 font-medium">
                  <span>10:32</span>
                </div>
              </div>
            </div>
          )}

          {/* Tasto "Invio video intro" */}
          {chatStep === 2 && (
            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={() => setChatStep(3)}
                className="px-5 py-2.5 text-xs sm:text-sm font-bold text-white bg-[#0284C7] hover:bg-[#0369A1] rounded-xl shadow-2xs hover:shadow-xs transition-all cursor-pointer"
              >
                Invio video intro
              </button>
            </div>
          )}

          {/* 3° Messaggio da parte nostra con simbolo del video */}
          {chatStep >= 3 && (
            <div className="flex justify-end transition-all duration-300 animate-in fade-in slide-in-from-right-2">
              <div className="max-w-md sm:max-w-lg bg-[#D9FDD3] rounded-2xl rounded-tr-xs p-4 shadow-2xs text-slate-800 text-sm sm:text-base leading-relaxed border border-[#C5F3BD] space-y-3">
                <p className="font-medium whitespace-pre-line">
                  Perfetto! In questo video di 1 minuto e 4 secondi vedi esattamente come funziona.
                  {'\n'}
                  Dagli un'occhiata e dimmi cosa ne pensi!
                </p>

                {/* Simbolo del video / Allegato Video */}
                <div className="bg-white/80 rounded-xl p-3 border border-slate-200/90 flex items-center gap-3">
                  <div className="w-12 h-12 rounded-lg bg-[#FF6B00] text-white flex items-center justify-center shrink-0 shadow-xs">
                    <Video className="w-6 h-6" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5 font-bold text-slate-900 text-sm truncate">
                      <PlayCircle className="w-4 h-4 text-[#FF6B00]" />
                      <span>Video Intro</span>
                    </div>
                    <span className="text-xs font-semibold text-slate-500">
                      Durata: 1 min e 4 sec (1:04)
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-end gap-1 mt-1 text-[11px] text-slate-500 font-semibold">
                  <span>10:33</span>
                  <CheckCheck className="w-3.5 h-3.5 text-[#53BDEB]" />
                </div>
              </div>
            </div>
          )}

          {/* 1° Avviso di attesa: ATTENDERE 12/24 ore */}
          {chatStep >= 3 && (
            <div className="flex justify-center my-3 transition-all duration-300 animate-in fade-in">
              <div className="bg-slate-200/90 text-slate-700 text-xs font-bold uppercase tracking-wider py-1.5 px-4 rounded-full shadow-2xs border border-slate-300/60 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-slate-500" />
                <span>ATTENDERE 12/24 ore</span>
              </div>
            </div>
          )}

          {/* Tasto 1° "Follow UP" */}
          {chatStep === 3 && (
            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={() => setChatStep(4)}
                className="px-5 py-2.5 text-xs sm:text-sm font-bold text-white bg-[#0284C7] hover:bg-[#0369A1] rounded-xl shadow-2xs hover:shadow-xs transition-all cursor-pointer"
              >
                Follow UP
              </button>
            </div>
          )}

          {/* 4° Messaggio (Follow UP dopo 12/24 ore) */}
          {chatStep >= 4 && (
            <div className="flex justify-end transition-all duration-300 animate-in fade-in slide-in-from-right-2">
              <div className="max-w-md sm:max-w-lg bg-[#D9FDD3] rounded-2xl rounded-tr-xs p-4 shadow-2xs text-slate-800 text-sm sm:text-base leading-relaxed border border-[#C5F3BD]">
                <p className="font-medium whitespace-pre-line">
                  Ciao Marco! Sei riuscito a vedere quel video da 1 minuto?
                  {'\n\n'}
                  Se ti piace, ti va di capire come iniziare subito a risparmiare?
                </p>
                <div className="flex items-center justify-end gap-1 mt-1.5 text-[11px] text-slate-500 font-semibold">
                  <span>Giorno dopo, 10:15</span>
                  <CheckCheck className="w-3.5 h-3.5 text-[#53BDEB]" />
                </div>
              </div>
            </div>
          )}

          {/* Tasto piccolo "Risposta" per il 4° messaggio */}
          {chatStep === 4 && (
            <div className="flex justify-start pt-2">
              <button
                type="button"
                onClick={() => setChatStep(5)}
                className="px-4 py-2 text-xs sm:text-sm font-bold text-slate-700 bg-white hover:bg-slate-50 rounded-xl border border-slate-300 shadow-2xs hover:shadow-xs transition-all cursor-pointer"
              >
                risposta
              </button>
            </div>
          )}

          {/* 5° Messaggio (Risposta di Marco: "Si certo") e 6° Messaggio da parte nostra */}
          {chatStep >= 5 && (
            <>
              {/* Risposta di Marco */}
              <div className="flex justify-start transition-all duration-300 animate-in fade-in slide-in-from-left-2">
                <div className="max-w-xs sm:max-w-sm bg-white rounded-2xl rounded-tl-xs p-3.5 shadow-2xs text-slate-800 text-sm sm:text-base font-semibold border border-slate-200">
                  <p>Si certo</p>
                  <div className="flex items-center justify-end mt-1 text-[11px] text-slate-400 font-medium">
                    <span>10:20</span>
                  </div>
                </div>
              </div>

              {/* Nostro messaggio successivo immediato */}
              <div className="flex justify-end transition-all duration-300 animate-in fade-in slide-in-from-right-2">
                <div className="max-w-md sm:max-w-lg bg-[#D9FDD3] rounded-2xl rounded-tr-xs p-4 shadow-2xs text-slate-800 text-sm sm:text-base leading-relaxed border border-[#C5F3BD]">
                  <p className="font-medium whitespace-pre-line">
                    Fantastico! Ho un breve video che ti mostra esattamente i dettagli e i passaggi pratici per partire.
                    {'\n\n'}
                    In più, mercoledì alle 21 c'è anche una diretta da 20 minuti se preferisci vederlo dal vivo.
                    {'\n\n'}
                    Ti mando il video o preferisci il link per la diretta?
                  </p>
                  <div className="flex items-center justify-end gap-1 mt-1.5 text-[11px] text-slate-500 font-semibold">
                    <span>10:21</span>
                    <CheckCheck className="w-3.5 h-3.5 text-[#53BDEB]" />
                  </div>
                </div>
              </div>

              {/* Scritta: "Attendere risposta e seguire il prospect" */}
              <div className="flex justify-center my-2 transition-all duration-300 animate-in fade-in">
                <div className="bg-amber-100/90 text-amber-900 text-xs font-bold py-1.5 px-4 rounded-full shadow-2xs border border-amber-300/70 flex items-center gap-1.5">
                  <UserCheck className="w-3.5 h-3.5 text-amber-700" />
                  <span>Attendere risposta e seguire il prospect</span>
                </div>
              </div>

              {/* Scritta: "ATTENDERE 12/24 ore" */}
              <div className="flex justify-center my-2 transition-all duration-300 animate-in fade-in">
                <div className="bg-slate-200/90 text-slate-700 text-xs font-bold uppercase tracking-wider py-1.5 px-4 rounded-full shadow-2xs border border-slate-300/60 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-slate-500" />
                  <span>ATTENDERE 12/24 ore</span>
                </div>
              </div>
            </>
          )}

          {/* Tasto 2° "Follow UP" */}
          {chatStep === 5 && (
            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={() => setChatStep(6)}
                className="px-5 py-2.5 text-xs sm:text-sm font-bold text-white bg-[#0284C7] hover:bg-[#0369A1] rounded-xl shadow-2xs hover:shadow-xs transition-all cursor-pointer"
              >
                Follow UP
              </button>
            </div>
          )}

          {/* 7° Messaggio (Follow UP finale) */}
          {chatStep >= 6 && (
            <div className="space-y-4 transition-all duration-300 animate-in fade-in slide-in-from-right-2">
              <div className="flex justify-end">
                <div className="max-w-md sm:max-w-lg bg-[#D9FDD3] rounded-2xl rounded-tr-xs p-4 shadow-2xs text-slate-800 text-sm sm:text-base leading-relaxed border border-[#C5F3BD]">
                  <p className="font-medium whitespace-pre-line">
                    Ciao Marco.
                    {'\n\n'}
                    Un saluto veloce per chiederti cosa ne pensi del video di ieri.
                    {'\n\n'}
                    Per capire come aiutarti al meglio: ti interessa principalmente abbattere le spese di casa o ti stuzzica anche l'idea di crearti un'entrata extra?
                  </p>
                  <div className="flex items-center justify-end gap-1 mt-1.5 text-[11px] text-slate-500 font-semibold">
                    <span>Giorno dopo, 11:00</span>
                    <CheckCheck className="w-3.5 h-3.5 text-[#53BDEB]" />
                  </div>
                </div>
              </div>

              {/* Tasto Strategia al termine della conversazione */}
              <div className="flex justify-center pt-3">
                <button
                  type="button"
                  onClick={onNavigateToFunnel}
                  className="inline-flex items-center gap-2 px-8 py-3.5 text-base sm:text-lg font-extrabold text-white bg-gradient-to-r from-[#FF6B00] via-[#F97316] to-[#0284C7] hover:opacity-95 rounded-2xl shadow-lg hover:shadow-xl transition-all cursor-pointer transform hover:-translate-y-0.5 active:translate-y-0"
                >
                  <span>Strategia</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
