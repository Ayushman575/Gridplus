'use client';

import React from 'react';
import { AlertTriangle, Home, Clock, Activity, ShieldCheck } from 'lucide-react';

interface FloatingMapHudProps {
  activeFaultCount: number;
  totalAffectedHomes: number;
  estimatedResolutionMinutes: number;
  lastClusterUpdate: string;
}

export const FloatingMapHud: React.FC<FloatingMapHudProps> = ({
  activeFaultCount,
  totalAffectedHomes,
  estimatedResolutionMinutes,
  lastClusterUpdate,
}) => {
  const hours = Math.floor(estimatedResolutionMinutes / 60);
  const mins = estimatedResolutionMinutes % 60;
  const timeDisplay = `${hours > 0 ? `${hours}h ` : ''}${mins}m`;

  return (
    <div className="absolute top-4 left-1/2 -translate-x-1/2 z-30 w-[94%] max-w-2xl pointer-events-auto">
      <div className="glass-panel-dark text-white rounded-2xl px-5 py-3.5 shadow-2xl flex flex-wrap items-center justify-between gap-4 border border-slate-700/80">
        {/* Metric 1: Active Faults */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-red-500/20 border border-red-500/30 flex items-center justify-center shrink-0">
            <AlertTriangle className="w-5 h-5 text-red-400 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-2xl font-black tracking-tight text-white">
                {activeFaultCount}
              </span>
              <span className="inline-block w-2 h-2 rounded-full bg-red-500 animate-ping" />
            </div>
            <p className="text-[11px] font-medium text-slate-400 uppercase tracking-wider">
              Active Faults
            </p>
          </div>
        </div>

        {/* Divider */}
        <div className="hidden sm:block h-9 w-[1px] bg-slate-700/80" />

        {/* Metric 2: Affected Households */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-sky-500/20 border border-sky-500/30 flex items-center justify-center shrink-0">
            <Home className="w-5 h-5 text-sky-400" />
          </div>
          <div>
            <span className="text-2xl font-black tracking-tight text-white">
              {totalAffectedHomes.toLocaleString()}
            </span>
            <p className="text-[11px] font-medium text-slate-400 uppercase tracking-wider">
              Affected Homes
            </p>
          </div>
        </div>

        {/* Divider */}
        <div className="hidden sm:block h-9 w-[1px] bg-slate-700/80" />

        {/* Metric 3: Est. Resolution Countdown */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center shrink-0">
            <Clock className="w-5 h-5 text-amber-400" />
          </div>
          <div>
            <span className="text-2xl font-black tracking-tight text-amber-300">
              {timeDisplay}
            </span>
            <p className="text-[11px] font-medium text-slate-400 uppercase tracking-wider">
              Est. Restoration
            </p>
          </div>
        </div>

        {/* Real-time sync badge */}
        <div className="w-full sm:w-auto pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-800 flex items-center justify-between sm:justify-end gap-2 text-[10px] text-slate-400">
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>PostGIS Clustered</span>
          </div>
          <span className="text-slate-500">•</span>
          <div className="flex items-center gap-1">
            <Activity className="w-3 h-3 text-sky-400" />
            <span>Sync: {lastClusterUpdate}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

