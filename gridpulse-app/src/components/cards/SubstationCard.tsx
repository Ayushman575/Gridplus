'use client';

import React from 'react';
import { Thermometer, Zap, Activity, Clock, AlertCircle } from 'lucide-react';
import { FeederNode } from '@/types/gridpulse';

interface SubstationCardProps {
  feeder: FeederNode;
}

export const SubstationCard: React.FC<SubstationCardProps> = ({ feeder }) => {
  const loadPercentage = Math.min(100, Math.round((feeder.currentLoadKw / feeder.capacityKw) * 100));

  return (
    <div className="glass-panel rounded-2xl p-4 sm:p-5 flex flex-col justify-between hover:shadow-lg transition-all border border-slate-200">
      <div>
        <div className="flex items-start justify-between gap-2 mb-3">
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-sky-100 text-sky-800 border border-sky-200">
                DISCOM Substation
              </span>
              <span className="text-xs font-semibold text-slate-500">PVVNL Zone 1</span>
            </div>
            <h3 className="font-extrabold text-sm sm:text-base text-slate-900 mt-1">
              Sector 62 Main Substation
            </h3>
            <p className="text-xs text-slate-500">{feeder.name}</p>
          </div>
          <div className="text-right">
            <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
              Overloaded
            </span>
          </div>
        </div>

        {/* Load & Telemetry Bar */}
        <div className="space-y-1.5 mb-4">
          <div className="flex justify-between text-xs font-medium text-slate-600">
            <span>Transformer Load</span>
            <span className="font-bold text-slate-800">
              {feeder.currentLoadKw} kW / {feeder.capacityKw} kW ({loadPercentage}%)
            </span>
          </div>
          <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden border border-slate-200">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                loadPercentage > 80 ? 'bg-amber-500' : 'bg-emerald-500'
              }`}
              style={{ width: `${loadPercentage}%` }}
            />
          </div>
        </div>
      </div>

      {/* Grid of Key Telemetry Parameters */}
      <div className="grid grid-cols-3 gap-2 pt-3 border-t border-slate-100">
        <div className="bg-slate-50/80 rounded-xl p-2.5 text-center border border-slate-200/60">
          <div className="flex items-center justify-center text-rose-500 mb-1">
            <Thermometer className="w-4 h-4" />
          </div>
          <p className="text-xs font-black text-slate-800">{feeder.temperatureC}°C</p>
          <p className="text-[10px] text-slate-500">Ambient Temp</p>
        </div>

        <div className="bg-slate-50/80 rounded-xl p-2.5 text-center border border-slate-200/60">
          <div className="flex items-center justify-center text-sky-500 mb-1">
            <Clock className="w-4 h-4" />
          </div>
          <p className="text-xs font-black text-slate-800">{feeder.lineAgeYears} Yrs</p>
          <p className="text-[10px] text-slate-500">Line Cable Age</p>
        </div>

        <div className="bg-slate-50/80 rounded-xl p-2.5 text-center border border-slate-200/60">
          <div className="flex items-center justify-center text-emerald-500 mb-1">
            <Activity className="w-4 h-4" />
          </div>
          <p className="text-xs font-black text-slate-800">{feeder.healthPercent}%</p>
          <p className="text-[10px] text-slate-500">Health Index</p>
        </div>
      </div>
    </div>
  );
};

