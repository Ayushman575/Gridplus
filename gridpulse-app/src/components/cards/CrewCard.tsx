'use client';

import React from 'react';
import { Truck, CheckCircle2, AlertOctagon, Camera, PhoneCall, ExternalLink } from 'lucide-react';

interface CrewCardProps {
  outageClusterName: string;
}

export const CrewCard: React.FC<CrewCardProps> = ({ outageClusterName }) => {
  return (
    <div className="glass-panel rounded-2xl p-4 sm:p-5 flex flex-col justify-between hover:shadow-lg transition-all border border-slate-200">
      <div>
        <div className="flex items-start justify-between gap-2 mb-3">
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-amber-100 text-amber-800 border border-amber-200">
                DISCOM Rapid Response
              </span>
              <span className="text-xs text-slate-500 font-medium">Van #UP-16-EV-4412</span>
            </div>
            <h3 className="font-extrabold text-sm sm:text-base text-slate-900 mt-1">
              Field Repair Crew #04 On-Site
            </h3>
            <p className="text-xs text-slate-500">Assigned: {outageClusterName}</p>
          </div>
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Engaged
          </span>
        </div>

        {/* Real-time Field Photo & Status Box */}
        <div className="relative rounded-xl overflow-hidden bg-slate-900 border border-slate-800 h-28 flex items-center justify-center text-white mb-3 group">
          {/* Simulated On-Site Substation / Feeder Cable Photo */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/60 to-transparent z-10" />
          <div className="absolute top-2 left-2 z-20 flex items-center gap-1 bg-black/60 backdrop-blur-xs text-[10px] px-2 py-0.5 rounded-md font-mono text-slate-300">
            <Camera className="w-3 h-3 text-sky-400" />
            <span>DISCOM Field Cam • 12m ago</span>
          </div>
          <div className="z-10 text-center px-4">
            <p className="text-xs font-semibold text-slate-200">High-Tension 11kV Joint Replacement</p>
            <p className="text-[10px] text-amber-400 font-medium mt-0.5">Estimated cable joint cure: ~40 mins</p>
          </div>
        </div>
      </div>

      {/* Crew Dispatch Timeline & Quick WhatsApp Action */}
      <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
        <div className="flex items-center gap-2 text-slate-600">
          <Truck className="w-4 h-4 text-sky-600" />
          <div>
            <p className="font-semibold text-slate-800 text-[11px]">Lineman Lead: Suresh Kumar</p>
            <p className="text-[10px] text-slate-500">Contact: +91 98710-XXXXX</p>
          </div>
        </div>

        <button
          onClick={() => alert('Sending simulated WhatsApp query to DISCOM Control Desk...')}
          className="px-2.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-medium text-[11px] flex items-center gap-1 transition-all cursor-pointer shadow-xs"
        >
          <PhoneCall className="w-3 h-3" />
          <span>Call Dispatch</span>
        </button>
      </div>
    </div>
  );
};

