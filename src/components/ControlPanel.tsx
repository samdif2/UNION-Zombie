import React from 'react';
import { Users, Minus, Plus } from 'lucide-react';

interface ControlPanelProps {
  initialContacts: number;
  onChangeContacts: (val: number) => void;
  minContacts?: number;
  maxContacts?: number;
}

export const ControlPanel: React.FC<ControlPanelProps> = ({
  initialContacts,
  onChangeContacts,
  minContacts = 1,
  maxContacts = 100000,
}) => {
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawVal = e.target.value.replace(/\D/g, '');
    const num = rawVal === '' ? 0 : parseInt(rawVal, 10);
    onChangeContacts(num);
  };

  const handleStep = (step: number) => {
    const nextVal = Math.max(minContacts, Math.min(maxContacts, initialContacts + step));
    onChangeContacts(nextVal);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6 shadow-sm">
      <div className="flex flex-col gap-4">
        {/* Header */}
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-[#00A8E8]/10 text-[#00A8E8] flex items-center justify-center font-bold">
            <Users className="w-5 h-5" />
          </div>
          <div>
            <label htmlFor="contacts-input" className="block text-sm font-bold text-slate-900 tracking-tight">
              Contatti Iniziali in Rubrica
            </label>
          </div>
        </div>

        {/* Big Number Input with Stepper Controls */}
        <div className="flex items-center gap-2">
          {/* Stepper Down */}
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => handleStep(-50)}
              className="w-10 h-11 flex items-center justify-center rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs transition-colors cursor-pointer"
              title="-50 contatti"
            >
              -50
            </button>
            <button
              type="button"
              onClick={() => handleStep(-10)}
              className="w-10 h-11 flex items-center justify-center rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold transition-colors cursor-pointer"
              title="-10 contatti"
            >
              <Minus className="w-4 h-4" />
            </button>
          </div>

          {/* Direct Input */}
          <div className="relative flex-1">
            <input
              id="contacts-input"
              type="text"
              inputMode="numeric"
              pattern="[0-9]*"
              value={initialContacts === 0 ? '' : initialContacts}
              onChange={handleInputChange}
              className="w-full h-11 px-4 text-center text-2xl font-extrabold text-slate-900 bg-slate-50 border-2 border-slate-200 focus:border-[#00A8E8] focus:bg-white focus:outline-none rounded-xl transition-all tracking-tight"
              placeholder="500"
            />
          </div>

          {/* Stepper Up */}
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => handleStep(10)}
              className="w-10 h-11 flex items-center justify-center rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold transition-colors cursor-pointer"
              title="+10 contatti"
            >
              <Plus className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => handleStep(50)}
              className="w-10 h-11 flex items-center justify-center rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs transition-colors cursor-pointer"
              title="+50 contatti"
            >
              +50
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
